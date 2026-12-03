// components/Skeleton.tsx
import { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  DimensionValue,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
  useColorScheme,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type Variant = "pulse" | "shimmer";

export type SkeletonProps = {
  width?: DimensionValue;
  height?: DimensionValue;
  radius?: number;
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
};

const COLORS = {
  light: { base: "#e1e1e6", highlight: "rgba(255,255,255,0.6)" },
  dark: { base: "#2c2c30", highlight: "rgba(255,255,255,0.08)" },
};

// Respects the phone's "Reduce motion" accessibility setting
function useReduceMotion() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduceMotion);
    return () => sub.remove();
  }, []);

  return reduceMotion;
}

export function Skeleton({
  width = "100%",
  height = 16,
  radius = 8,
  variant = "shimmer",
  style,
}: SkeletonProps) {
  const colors = COLORS[useColorScheme() === "dark" ? "dark" : "light"];
  const reduceMotion = useReduceMotion();
  const progress = useRef(new Animated.Value(0)).current;
  const [boxWidth, setBoxWidth] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const animation =
      variant === "pulse"
        ? Animated.loop(
            Animated.sequence([
              Animated.timing(progress, { toValue: 1, duration: 700, useNativeDriver: true }),
              Animated.timing(progress, { toValue: 0, duration: 700, useNativeDriver: true }),
            ])
          )
        : Animated.loop(
            Animated.timing(progress, { toValue: 1, duration: 1200, useNativeDriver: true })
          );

    progress.setValue(0);
    animation.start();
    return () => animation.stop();
  }, [variant, reduceMotion, progress]);

  const pulseOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-boxWidth, boxWidth],
  });

  const showShimmer = variant === "shimmer" && !reduceMotion && boxWidth > 0;

  return (
    <Animated.View
      onLayout={
        variant === "shimmer" ? (e) => setBoxWidth(e.nativeEvent.layout.width) : undefined
      }
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: colors.base,
          overflow: "hidden",
        },
        variant === "pulse" && !reduceMotion && { opacity: pulseOpacity },
        style,
      ]}
    >
      {showShimmer && (
        <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateX }] }]}>
          <LinearGradient
            colors={["transparent", colors.highlight, "transparent"]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      )}
    </Animated.View>
  );
}

type SkeletonListProps = {
  count?: number;
  itemHeight?: number;
  gap?: number;
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
};

// Varied widths make the placeholder look like real content
const ROW_WIDTHS: DimensionValue[] = ["100%", "100%", "70%", "100%", "85%"];

export function SkeletonList({
  count = 5,
  itemHeight = 64,
  gap = 12,
  variant,
  style,
}: SkeletonListProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
      style={[{ gap }, style]}
    >
      {Array.from({ length: count }, (_, i) => (
        <Skeleton
          key={i}
          width={ROW_WIDTHS[i % ROW_WIDTHS.length]}
          height={itemHeight}
          radius={12}
          variant={variant}
        />
      ))}
    </View>
  );
}
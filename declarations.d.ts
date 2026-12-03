// Tells TypeScript what importing a .svg file gives you: a component that
// accepts react-native-svg props (width, height, fill, color, ...).
declare module "*.svg" {
  import React from "react";
  import { SvgProps } from "react-native-svg";
  const content: React.FC<SvgProps>;
  export default content;
}

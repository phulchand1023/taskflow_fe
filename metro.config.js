// Metro (the bundler) config. Starts from Expo's defaults and adds SVG support,
// so `import Logo from "./logo.svg"` gives a React component instead of an asset ID.
// Changes here need a cache-cleared restart: `npx expo start -c`
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
const { transformer, resolver } = config;

config.transformer = {
  ...transformer,
  // Turn .svg files into React components at build time
  babelTransformerPath: require.resolve("react-native-svg-transformer/expo"),
};

config.resolver = {
  ...resolver,
  // Stop treating .svg as an image asset...
  assetExts: resolver.assetExts.filter((ext) => ext !== "svg"),
  // ...and treat it as source code instead
  sourceExts: [...resolver.sourceExts, "svg"],
};

module.exports = config;

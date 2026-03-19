# react-native-ease-ticker 🚀

Lightweight, high-performance news ticker (scrolling marquee) component for React Native, powered by [react-native-ease](https://github.com/AppAndFlow/react-native-ease).

- **Native Performance**: Animations run on the native thread (Core Animation/Android Animator).
- **Infinite Loop**: Seamlessly scrolls children in a loop.
- **Customizable**: Control duration, direction, easing, and styles.
- **TypeScript**: Written in TypeScript with full type support.
- **New Architecture**: Built for the React Native New Architecture (Fabric).

## Installation

```sh
# Using npm
npm install react-native-ease-ticker react-native-ease

# Using yarn
yarn add react-native-ease-ticker react-native-ease

# Using pnpm
pnpm add react-native-ease-ticker react-native-ease

# Using bun
bun add react-native-ease-ticker react-native-ease
```

> **Note**: `react-native-ease` is a peer dependency. Make sure it's installed in your project.

## Usage

```tsx
import { Ticker } from 'react-native-ease-ticker';

// ...

export default function MyComponent() {
  return (
    <Ticker duration={10000} direction="left">
      <View style={{ padding: 10 }}>
        <Text>⚡️ BREAKING: New library released! </Text>
      </View>
      <View style={{ padding: 10 }}>
        <Text>🚀 Built for performance. </Text>
      </View>
    </Ticker>
  );
}
```

## Props

| Prop                    | Type                | Default    | Description                                                   |
| :---------------------- | :------------------ | :--------- | :------------------------------------------------------------ |
| `children`              | `ReactNode`         | Required   | Content to be scrolled.                                       |
| `duration`              | `number`            | `10000`    | Time (ms) for one full scroll.                                |
| `direction`             | `'left' \| 'right'` | `'left'`   | Direction of movement.                                        |
| `easing`                | `EasingType`        | `'linear'` | Easing function ('linear', 'easeIn', 'easeOut', 'easeInOut'). |
| `loop`                  | `boolean`           | `true`     | Whether the ticker should loop.                               |
| `style`                 | `ViewStyle`         | `-`        | Style for the container.                                      |
| `contentContainerStyle` | `ViewStyle`         | `-`        | Style for the inner scrolling container.                      |

## License

MIT

---

Made by [kyrylokap](https://github.com/kyrylokap)

import { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import type { ViewStyle, StyleProp } from 'react-native';
import { EaseView, type EasingType } from 'react-native-ease';

export type TickerProps = {
  /**
   * Children to be displayed in the ticker.
   */
  children: React.ReactNode;
  /**
   * Duration of one full loop in milliseconds.
   * Default: 10000
   */
  duration?: number;
  /**
   * Direction of the ticker.
   * Default: 'left'
   */
  direction?: 'left' | 'right';
  /**
   * Easing function for the animation.
   * Default: 'linear'
   */
  easing?: EasingType;
  /**
   * Styles for the outer container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Styles for the content container.
   */
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export const Ticker = memo<TickerProps>(
  ({
    children,
    duration = 10000,
    direction = 'left',
    easing = 'linear',
    style,
  }) => {
    return (
      <View style={[styles.container, style]}>
        <EaseView
          key={`${direction}`}
          initialAnimate={{ translateX: 0 }}
          animate={{ translateX: -100 }}
          transition={{
            type: 'timing',
            duration,
            easing,
            loop: 'reverse',
          }}
          style={styles.content}
        >
          <View style={styles.childContainer}>{children}</View>
        </EaseView>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    width: '100%',
  },
  content: {
    flexDirection: 'row',
  },
  childContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

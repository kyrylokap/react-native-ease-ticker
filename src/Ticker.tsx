import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import type { LayoutChangeEvent, ViewStyle, StyleProp } from 'react-native';
import { EaseView } from 'react-native-ease';
import type { EasingType } from 'react-native-ease';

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
   * Whether to loop the animation.
   * Default: true
   */
  loop?: boolean;
  /**
   * Styles for the outer container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Styles for the content container.
   */
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export const Ticker = React.memo<TickerProps>(
  ({
    children,
    duration = 10000,
    direction = 'left',
    easing = 'linear',
    loop = true,
    style,
    contentContainerStyle,
  }) => {
    const [contentWidth, setContentWidth] = useState(0);

    const handleContentLayout = useCallback((event: LayoutChangeEvent) => {
      const { width } = event.nativeEvent.layout;
      // contentWidth is 1/2 of total if duplicate
      setContentWidth(width / 2);
    }, []);

    // Use the native loop capability of EaseView for maximum performance
    const startValue = direction === 'left' ? 0 : -contentWidth;
    const endValue = direction === 'left' ? -contentWidth : 0;

    // We only render when contentWidth is known to avoid "jumping" initial state
    return (
      <View style={[styles.container, style]}>
        <EaseView
          style={[styles.content, contentContainerStyle]}
          onLayout={handleContentLayout}
          initialAnimate={
            contentWidth > 0 ? { translateX: startValue } : undefined
          }
          animate={contentWidth > 0 ? { translateX: endValue } : undefined}
          transition={{
            type: 'timing',
            duration: duration,
            easing: easing,
            loop: loop ? 'repeat' : undefined,
          }}
        >
          <View style={styles.childContainer}>{children}</View>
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

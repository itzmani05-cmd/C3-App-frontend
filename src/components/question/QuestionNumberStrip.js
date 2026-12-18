import React, { useEffect, useRef } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import AppText from '../ui/AppText';
import { COLORS, tw } from '../../theme';

const CHIP = 38;
const GAP = 8;

// A row of question numbers so a student can jump straight to question 50 instead of pressing Next fifty times. The
// current question is filled blue, a bookmarked one is violet, and the row scrolls to keep the current one in view.
export default function QuestionNumberStrip({ total, current, isBookmarked, onSelect }) {
  const scroller = useRef(null);

  useEffect(() => {
    const x = Math.max(0, current * (CHIP + GAP) - CHIP * 2);
    scroller.current?.scrollTo({ x, animated: true });
  }, [current]);

  const numbers = Array.from({ length: total }, (_, i) => i);

  return (
    <ScrollView
      ref={scroller}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={tw`px-4 py-2`}
      keyboardShouldPersistTaps="handled"
    >
      {numbers.map((i) => {
        const active = i === current;
        const saved = isBookmarked(i);
        const background = active ? (saved ? COLORS.violet600 : COLORS.brand600) : saved ? COLORS.violet50 : COLORS.white;
        const border = saved ? COLORS.violet600 : active ? COLORS.brand600 : COLORS.slate200;
        const color = active ? COLORS.white : saved ? COLORS.violet700 : COLORS.slate900;

        return (
          <TouchableOpacity
            key={i}
            onPress={() => onSelect(i)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`Question ${i + 1}${saved ? ', saved' : ''}`}
            accessibilityState={{ selected: active }}
            style={[
              tw`items-center justify-center rounded-lg border`,
              { width: CHIP, height: CHIP, marginRight: i === total - 1 ? 0 : GAP, backgroundColor: background, borderColor: border },
            ]}
          >
            <AppText variant={active || saved ? 'bold' : 'semiBold'} type="small" style={{ color }}>
              {i + 1}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

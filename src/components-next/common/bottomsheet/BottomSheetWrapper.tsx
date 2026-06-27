import React, { PropsWithChildren } from 'react';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { tailwind } from '@/theme';

export const BottomSheetWrapper = (props: PropsWithChildren) => {
  const { children } = props;
  return (
    <BottomSheetView style={tailwind.style('bg-white dark:bg-gray-950')}>
      {children}
    </BottomSheetView>
  );
};

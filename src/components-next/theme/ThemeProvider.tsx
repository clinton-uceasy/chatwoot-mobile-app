import React, { useEffect, useState } from 'react';
import { useColorScheme, View } from 'react-native';
import { useDeviceContext, useAppColorScheme } from 'twrnc';
import { tailwind } from '@/theme';
import { useAppSelector } from '@/hooks';
import { selectTheme } from '@/store/settings/settingsSelectors';

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useAppSelector(selectTheme);
  const systemColorScheme = useColorScheme();
  const [renderKey, setRenderKey] = useState(0);

  useDeviceContext(tailwind, { observeDeviceColorSchemeChanges: false });
  const [colorScheme, , setColorScheme] = useAppColorScheme(tailwind);

  const resolvedTheme = theme === 'system'
    ? (systemColorScheme === 'dark' ? 'dark' : 'light')
    : (theme as 'light' | 'dark');

  useEffect(() => {
    if (colorScheme !== resolvedTheme) {
      setColorScheme(resolvedTheme);
      // Bump render key to force all children to re-evaluate styles
      setRenderKey(k => k + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedTheme]);

  return <View style={{ flex: 1 }} key={renderKey}>{children}</View>;
};

export default ThemeProvider;

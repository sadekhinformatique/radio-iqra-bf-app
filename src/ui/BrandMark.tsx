import { View } from 'react-native';

import { useI18n } from '@/i18n/I18nProvider';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, radius } from '@/theme/tokens';

import { AppText } from './AppText';
import { Motif } from './Motif';

export interface BrandMarkProps {
  size?: number;
  testID?: string;
}

/**
 * Mot-symbole typographique provisoire (B-03 : logos officiels non fournis).
 * Le mot « اقرأ » est composé en Amiri sur motif octogonal ; aucun emblème inventé.
 */
export function BrandMark({ size = layout.logoPlaceholderSize, testID }: BrandMarkProps) {
  const { colors } = useTheme();
  const { t } = useI18n();

  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="image"
      accessibilityLabel={t('welcome.logoA11y')}
      style={{
        width: size,
        height: size,
        borderRadius: radius.xl,
        backgroundColor: colors.vertProfond,
        borderWidth: 1,
        borderColor: 'rgba(201, 164, 76, 0.55)',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <Motif
        size={size * 1.55}
        color={colors.or}
        opacity={0.24}
        style={{ position: 'absolute' }}
      />
      <AppText
        variant="arabicHeadline"
        color={colors.or}
        align="center"
        accessible={false}
        style={{
          fontSize: Math.round(size * 0.4),
          lineHeight: Math.round(size * 0.64),
        }}
      >
        اقرأ
      </AppText>
      <View
        style={{
          width: size * 0.34,
          height: 1.5,
          backgroundColor: colors.or,
          marginTop: 2,
          opacity: 0.9,
        }}
      />
    </View>
  );
}

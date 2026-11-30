import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettierRecommended from 'eslint-plugin-prettier/recommended'

/**
 * ESLint 9 flat config (기존 .eslintrc.js 대체)
 * - Next.js 권장 규칙(core-web-vitals, typescript) + Prettier
 */
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierRecommended,
  {
    rules: {
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off',
      'prefer-const': 'off',
      'prettier/prettier': 'warn',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      'react-hooks/exhaustive-deps': 'off',
      // eslint-plugin-react-hooks 7(React Compiler 기반) 신규 규칙 : 기존 코드 패턴 점검용으로 경고 처리
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      // service 객체의 메소드(useSWR 래핑)를 hook 으로 사용하는 기존 구조 유지
      'react-hooks/rules-of-hooks': 'warn',
      'react/no-children-prop': 'warn',
      'react/display-name': 'warn',
      'no-restricted-imports': [
        'error',
        {
          patterns: ['@mui/*/*/*'],
        },
      ],
    },
  },
  {
    files: ['**/*.d.ts'],
    rules: { 'no-var': 'off' },
  },
  globalIgnores(['.next/**', 'dist/**', 'node_modules/**', 'coverage/**', 'next-env.d.ts']),
])

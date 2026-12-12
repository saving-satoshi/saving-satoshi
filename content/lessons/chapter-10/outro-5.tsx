'use client'

import { useTranslations } from 'hooks'
import { ChapterEnd } from 'ui'

export const metadata = {
  title: 'chapter_ten.outro_five.title',
  navigation_title: 'chapter_ten.outro_five.nav_title',
  image: '/assets/images/chapter-10-outro-5.jpg',
  theme: 'bg-transparent/40',
  secondaryTheme: 'bg-[#886038]',
  gradientTheme: 'from-[#886038] via-[#886038BF]',
  key: 'CH10OUT5',
}

export default function Outro5({ lang }) {
  const t = useTranslations(lang)

  return (
    <ChapterEnd
      image={metadata.image}
      direction="left"
      lang={lang}
      theme={metadata.secondaryTheme}
      gradientTheme={metadata.gradientTheme}
      saveAndProceed
    >
      <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
        {t('chapter_ten.outro_five.heading_one')}
      </h1>
      <p className="mt-4 font-nunito text-lg text-white sm:text-xl lg:text-xl">
        {t('chapter_ten.outro_five.paragraph_one')}
      </p>
    </ChapterEnd>
  )
}

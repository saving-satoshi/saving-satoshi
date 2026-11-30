'use client'

import { useEffect } from 'react'
import { useTranslations } from 'hooks'

import { Text } from 'ui'
import { SpoilerContext } from './SpoilerContext'

// Capture-phase blocker: stops copy/cut/context-menu/drag before the event
// reaches Monaco's hidden textarea or the browser's default handler.
const block = (e: React.SyntheticEvent) => {
  e.preventDefault()
  e.stopPropagation()
}

export default function ResourcePage({
  lang,
  readingResources,
  tipsResources,
  codeResources,
}: {
  lang: string
  readingResources?: React.ReactElement | string
  tipsResources?: React.ReactElement | string
  codeResources?: React.ReactElement | string
}) {
  const t = useTranslations(lang)

  return (
    <>
      <div>
        {readingResources && (
          <>
            <Text className="text-3xl font-bold">
              {t('help_page.main_heading')}
            </Text>
            {readingResources}
            <hr className="my-7 h-[1px] w-full opacity-25" />
          </>
        )}
        {tipsResources && (
          <>
            <Text className="text-3xl font-bold">
              {t('help_page.tips_heading')}
            </Text>
            {tipsResources}
            <hr className="my-7 h-[1px] w-full opacity-25" />
          </>
        )}
        {codeResources && (
          <>
            <Text className="text-3xl font-bold">
              {t('help_page.spoilers_heading')}
            </Text>
            <SpoilerContext.Provider value={true}>
              <div
                className="flex select-none flex-col gap-[15px]"
                onCopyCapture={block}
                onCutCapture={block}
                onContextMenuCapture={block}
                onDragStartCapture={block}
              >
                {codeResources}
              </div>
            </SpoilerContext.Provider>
            <hr className="my-7 h-[1px] w-full opacity-25" />
          </>
        )}
        <>
          <footer className="pb-4 text-base text-white">
            {t('help_page.feedback')}{' '}
          </footer>
        </>
      </div>
    </>
  )
}

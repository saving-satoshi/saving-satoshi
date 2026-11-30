'use client'

import clsx from 'clsx'
import { useContext } from 'react'
import { CopyButton } from 'shared'
import { SpoilerContext, SpoilerNote } from './SpoilerContext'

export default function CodeExample({
  code,
  language,
  copy,
  text,
  className,
}: {
  code: string
  language: string
  copy?: boolean
  text?: boolean
  className?: string
}) {
  const inSpoiler = useContext(SpoilerContext)
  return (
    <pre className={clsx('bg-[#00000033] p-2', className)}>
      <span
        className={clsx(
          `language-${language} flex items-center justify-between pl-2 pr-0`,
          {
            'break-all': !text,
            'break-word': text,
          }
        )}
      >
        {code}
        {copy && !inSpoiler ? <CopyButton compact content={code} /> : null}
        {inSpoiler ? <SpoilerNote /> : null}
      </span>
    </pre>
  )
}

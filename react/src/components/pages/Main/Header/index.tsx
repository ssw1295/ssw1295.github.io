import _ from 'lodash'
import $ from 'jquery'

import HamburgerMenu from './HamburgerMenu/index'
import ThemeToggle from './ThemeToggle/index'

import './index.scss'

import {
  ValidRouteBase,
} from '@/types/route'

const COMPONENT_NAME = 'header'

export default function Header({
  isForExport,
  isRaining,
  onChangeIsRaining,
}: {
  isForExport: boolean
  isRaining: boolean
  onChangeIsRaining: (isRaining: boolean) => void
}) {
  const handleClickScrollToTarget = (title: string) => {
    // 하이픈은 살리고 소문자화만 적용
    const titleValue = title.toLowerCase()

    const $sectionWrapper = $(`.section-wrapper`)
    const $targetElement = _.find($sectionWrapper, (section) => {
      return $(section).find(`#${titleValue}`).length > 0
    })

    if (!!$targetElement) {
      $targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  const defaultComponent = <>
    <div
      className="header-left"
    >
      <ThemeToggle />
      <div>
        <button
          onClick={() => onChangeIsRaining(!isRaining)}
        >{isRaining ? '☂️' : '🌂'}</button>
      </div>
    </div>
    <div
      className="header-right"
    >
      <button
        onClick={() => handleClickScrollToTarget('profile')}
      >profile/</button>
      <button
        onClick={() => handleClickScrollToTarget('career')}
      >career/</button>
      <button
        onClick={() => handleClickScrollToTarget('work-projects')}
      >works/</button>
      <button
        onClick={() => handleClickScrollToTarget('side-projects')}
      >sides/</button>
      <button
        onClick={() => handleClickScrollToTarget('skills')}
      >skills/</button>
      {/* <button
        onClick={() => handleClickScrollToTarget('contact')}
      >contact/</button> */}
    </div>
  </>

  const noticeForExportComponent = (
    <div className="notice-for-export">
      {/* <div>해당 내용은 웹 페이지에서 발췌한 내용입니다.</div> */}
      <div>자세한 내용은 다음을 참고해주세요!</div>
      <a href="https://www.seosangwon.com/hello" target="_blank" rel="noopener noreferrer">https://www.seosangwon.com/hello</a>
    </div>
  )

  return <div className={COMPONENT_NAME}>
    {isForExport ? defaultComponent : defaultComponent}
  </div>
}
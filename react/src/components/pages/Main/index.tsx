import {
  useState,
} from 'react'

import Header from './Header/index'
import Content from './Content/index'
import Footer from './Footer/index'

import Rain from '@/components/drafts/weathers/Rain/index'

import './index.scss'

const COMPONENT_NAME = 'main'

export default ({
  isForExport = false,
}: {
  isForExport?: boolean
}) => {
  const [isRaining, setIsRaining] = useState(false)

  return <>
    <div
      className={COMPONENT_NAME}
    >
      <Rain
        isRaining={isRaining}
      />

      {isForExport ? (
        <div className="notice-for-export">
          {/* <div>해당 내용은 웹 페이지에서 발췌한 내용입니다.</div> */}
          <div>자세한 내용은 아래 링크를 참고해주세요!</div>
          <a href="https://www.seosangwon.com/hello" target="_blank" rel="noopener noreferrer">https://www.seosangwon.com/hello</a>
        </div>
      ) : (
        <Header
          isRaining={isRaining}
          onChangeIsRaining={setIsRaining}
          isForExport={isForExport}
        />
      )}

      <Content
        isForExport={isForExport}
      />

      <Footer />
    </div>
  </>
}
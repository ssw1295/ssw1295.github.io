import seoImage1 from '@/assets/images/seo1.png'
import seoImage2 from '@/assets/images/seo2.png'

import './index.scss'

const COMPONENT_NAME = 'profile'

export default ({
}: {
}) => {
  const getFullAge = () => {
    const birthDate = new Date('1995-09-27')
    const today = new Date()
    const age = today.getFullYear() - birthDate.getFullYear()
    return age
  }

  return <>
    <div className={COMPONENT_NAME} id={COMPONENT_NAME}>
      {/* 프로필 */}
      <div>
        <div className="left-side">
          <div className="info-area">
            <img
              className="profile-image"
              src={seoImage2}
              alt="my-image"
              width={240}
              style={{
                borderRadius: '50%',  // 완전한 원형
                objectFit: 'cover',   // 이미지 비율 유지
                aspectRatio: '1/1',   // 정사각형 비율 강제
              }}
            />
          </div>
          <div className="info-area">
            <table>
              <tbody>
                <tr>
                  <td>이름:</td>
                  <td>서상원</td>
                </tr>
                <tr>
                  <td>생년월일:</td>
                  <td>1995.09.27 {`(${getFullAge()}세)`}</td>
                </tr>
                <tr>
                  <td>학력:</td>
                  <td>국립공주대학교 전자공학</td>
                </tr>
                <tr>
                  <td>직무:</td>
                  <td>웹 풀스택</td>
                </tr>
                <tr>
                  <td>현직장:</td>
                  <td><a href="" target="_blank" rel="noopener noreferrer">-</a></td>
                </tr>
                <tr>
                  <td>거주:</td>
                  <td>서울특별시 동작구</td>
                </tr>
                <tr>
                  <td>연락처:</td>
                  <td>010-2854-1295</td>
                </tr>
                <tr>
                  <td>이메일:</td>
                  <td><a href="mailto:seosw1295@gmail.com">seosw1295@gmail.com</a></td>
                </tr>
                {/* <tr>
                  <td>GitHub:</td>
                  <td><a href="https://github.com/ssw1295" target="_blank" rel="noopener noreferrer">@ssw1295</a></td>
                </tr> */}
              </tbody>
            </table>
          </div>
        </div>

        <div className="right-side">
          <div
            className="introduce-area"
          >
            <div className="quote-mark">“</div>

            안녕하세요!😃<br />
            저는 6년차 웹 개발자 서상원입니다.<br />
            <br />
            프론트엔드, 백엔드, 클라우드 인프라 등 다양한 기술을 활용해 웹 서비스를 개발해 오고 있으며,<br />
            서비스의 설계부터 개발, 배포와 운영까지 개발의 여러 영역을 폭넓게 이해하고 있습니다.<br />
            <br />
            업무 외에도 개인 프로젝트와 프로그램 개발, 외주 작업을 즐겨 하고 있으며,<br />
            최근에는 AI와 이를 활용한 서비스 개발에도 관심을 가지고 공부하고 있습니다.<br />
            <br />
            특정 기술이나 분야에 얽매이지 않고,<br />
            사람들과 함께 새로운 것을 배우고 직접 만들어 보는 것을 좋아합니다.<br />

            <div className="quote-mark">”</div>
          </div>
        </div>
      </div>
    </div>
  </>
}
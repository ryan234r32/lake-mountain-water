export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* 頂部導覽列 */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">湖山水會館</h1>
              <p className="text-slate-600 text-sm">位於礁溪的教育機構</p>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-600 hover:text-slate-800 transition-colors">關於我們</a>
              <a href="#activities" className="text-slate-600 hover:text-slate-800 transition-colors">活動介紹</a>
              <a href="#rooms" className="text-slate-600 hover:text-slate-800 transition-colors">房間資訊</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-800 transition-colors">聯絡我們</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero 區塊 */}
      <section className="relative bg-gradient-to-b from-sky-50 to-emerald-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-slate-800 mb-6 leading-tight">
            歡迎來到宜蘭<br />
            <span className="text-emerald-700">湖山水人文空間</span>
          </h2>
          <p className="text-lg lg:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
            富有現代感的閩南式建築。呈現純樸古味、自然寧靜的設計。每位來訪的人都能透過這裡的空間語言感受到沈澱與安定的力量。歡迎大家加入我們的人文講堂的課程，花一天的時間好好感受這個空間的力量與自己對話。
          </p>
          <a href="#contact" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
            立即預約
          </a>
        </div>
      </section>

      {/* 關於我們區塊 */}
      <section id="about" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">關於湖山水</h3>
            <div className="w-20 h-1 bg-emerald-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                坐落於龍潭湖畔的四合院「湖山水」，是一個專為文化交流與身心靈成長而設立的人文空間。這裡環繞著蓮花池的寧靜景致，讓每位來訪者都能感受到大自然的祥和與美好。
              </p>

              <div className="bg-emerald-50 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-slate-800 mb-3">創立目的</h4>
                <p className="text-slate-600 leading-relaxed">
                  湖山水的設立旨在促進不同文化之間的對話與交流。我們希望通過各種活動，如茶道、書法、瑜伽、靜坐、冥想、舞蹈、藝術創作、雕塑和音樂等，為大家提供一個探索內心、啟發智慧的場所。這裡不僅僅是一個活動場地，更是一個讓人們找回內在平靜、提升心靈的聖地。
                </p>
              </div>

              <div className="bg-sky-50 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-slate-800 mb-3">文化交流</h4>
                <p className="text-slate-600 leading-relaxed">
                  透過演講、藝術和音樂，我們促進東西方不同文化和民族之間的相互理解與欣賞。倡導以「有趣」、「探索」和「美」的態度融入日常生活，提升大家的身心靈幸福。
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-100 to-sky-100 p-8 rounded-2xl">
              <div className="text-center">
                <div className="w-32 h-32 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">🏯</span>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-4">寧靜的四合院空間</h4>
                <p className="text-slate-600">
                  現代感的閩南式建築，融合傳統與現代，為每位訪客提供心靈沈澱的完美場所。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 活動介紹區塊 */}
      <section id="activities" className="py-16 lg:py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">活動介紹</h3>
            <div className="w-20 h-1 bg-emerald-600 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              我們提供多樣化的身心靈活動，幫助您探索內心、提升智慧
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🍵", title: "茶道", desc: "品味茶香，靜心修身" },
              { icon: "🖌️", title: "書法", desc: "筆墨丹青，陶冶情操" },
              { icon: "🧘", title: "瑜伽靜坐", desc: "身心合一，內在平靜" },
              { icon: "💃", title: "舞蹈", desc: "律動身體，釋放心靈" },
              { icon: "🎨", title: "藝術創作", desc: "創意表達，心靈對話" },
              { icon: "🗿", title: "雕塑", desc: "塑造形體，雕琢心境" },
              { icon: "🎵", title: "音樂", desc: "聲音療癒，共振心靈" },
              { icon: "🧘‍♀️", title: "冥想", desc: "深度放鬆，覺察內在" }
            ].map((activity, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4 text-center">{activity.icon}</div>
                <h4 className="font-bold text-lg text-slate-800 mb-2 text-center">{activity.title}</h4>
                <p className="text-slate-600 text-center text-sm">{activity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 房間資訊區塊 */}
      <section id="rooms" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">住宿環境</h3>
            <div className="w-20 h-1 bg-emerald-600 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600">
              提供舒適寧靜的住宿空間，讓您在自然環境中獲得充分休息
            </p>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-sky-50 p-8 lg:p-12 rounded-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏠</span>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">共6間房間</h4>
                <p className="text-slate-600">精心設計的住宿空間</p>
              </div>

              <div className="text-center">
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌿</span>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">自然環境</h4>
                <p className="text-slate-600">蓮花池環繞，寧靜祥和</p>
              </div>

              <div className="text-center">
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">✨</span>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">舒適體驗</h4>
                <p className="text-slate-600">現代設施，傳統美學</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 聯絡資訊區塊 */}
      <section id="contact" className="py-16 lg:py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">聯絡我們</h3>
            <div className="w-20 h-1 bg-emerald-400 mx-auto mb-6"></div>
            <p className="text-lg text-slate-300">
              歡迎聯絡我們，開始您的身心靈之旅
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">📍</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-2">地址</h4>
                  <p className="text-slate-300">262宜蘭縣礁溪鄉漳福路186號</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">📞</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-2">電話</h4>
                  <p className="text-slate-300">03 928 6789</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🏞️</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-2">位置特色</h4>
                  <p className="text-slate-300">龍潭湖畔四合院，蓮花池環繞</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl">
              <h4 className="font-bold text-xl text-white mb-6">預約諮詢</h4>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="您的姓名"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
                />
                <input
                  type="tel"
                  placeholder="聯絡電話"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
                />
                <textarea
                  rows={4}
                  placeholder="想了解的活動或課程"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
                ></textarea>
                <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
                  送出諮詢
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 頁尾 */}
      <footer className="bg-slate-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h5 className="text-xl font-bold text-white mb-2">湖山水會館</h5>
            <p className="text-slate-400 mb-4">位於礁溪的教育機構 · 人文空間 · 身心靈成長</p>
            <div className="border-t border-slate-700 pt-4">
              <p className="text-slate-500 text-sm">
                © 2024 湖山水會館. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
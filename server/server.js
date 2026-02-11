const express = require ('express')
const app = express()

const indexRouter = require('./routes/index')
const path = require('path')
const cors = require('cors')

// post 방식 데이터를 주고받을 때 필요한 미들웨어
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(express.json())

// npm run build를 통해 React 프로젝트를 하나의 
// index.html로 형성
// => 그 파일을 켜기 위해 정적인 파일을 담당하는 코드
app.use(express.static(path.join('../client/dist')))

app.use('/', indexRouter)

app.set('port', process.env.PORT || 3000)
app.listen(app.get('port'), () => {
    console.log(`${app.get('port')}번 포트에서 대기 중`)
})
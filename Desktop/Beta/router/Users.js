const express = require('express');
const router = express.Router();
const conn = require('../config/database')
//http://localhost:3000/user

// 할일 
// 1. 회원가입 입력받기 
// 2. 로그인 입력받기 
// 3. 비회원 입력받기 
// 4. 회원상태조정요청받기 
router.post("/login",(req,res)=>{
    console.log("로그인 통신 테스트")
    let { id, pw } = req.body
    let sql = `select * from members where id=? and pw=?`
    conn.query(sql,[id,pw], (err,rows)=>{
        if (err) {// 오류처리
            console.error("쿼리 오류:", err);
            return res.status(500).json({ message: "DB ERR" });
        }
        if (rows.length > 0) {//성공처리
            console.log("로그인 성공!");
            res.json({
                result: "success",
                user: rows[0]      // 필요 시 유저정보 추가
            });
        } else {
            console.log("LOGIN FAIL NOT SUCCESS");
            res.status(200).json({ result: "fail", message: "incorrect id or password" });
        }
    });
});



module.exports = router;
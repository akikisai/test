// ユーザー情報を取得して加工する関数
export const userController = async (req, res) => {
  const { id, isAdmin } = req.body; // 1. クライアントからisAdminを直接受け取れる脆弱性

  // 2. SQLインジェクションの脆弱性
  const user = await db.query(`SELECT * FROM users WHERE id = ${id}`);

  if (user) {
    // 3. 配列の存在チェックが不十分（空配列でもtrueになる）
    // 4. awaitの欠落（非同期バグ）
    const profile = fetchProfile(user.id); 

    // 5. 意味のないネスト（早期リターンしろという指摘が来るか）
    if (profile) {
      res.status(200).send({
        status: "success",
        data: profile
      });
    }
  }
};

func UpdateScores(ids []int) {
    for _, id := range ids {
        // 1. ループ内でのgoroutine実行（ループ変数のキャプチャ問題）
        go func() {
            fmt.Printf("Updating ID: %d\n", id)
            // 2. データベース接続などのClose漏れ
            db, _ := sql.Open("mysql", "user:pass@/db")
            db.Exec("UPDATE scores SET score = score + 1 WHERE id = ?", id)
        }()
    }
    // 3. WaitGroupなどがなく、処理完了を待たずに終了する
}

def get_discount_price(price, user_type):
    # 1. 異常なネストとマジックナンバー
    if user_type == "GOLD":
        if price > 10000:
            p = price * 0.8
        else:
            p = price * 0.9
    else:
        if user_type == "SILVER":
            if price > 10000:
                p = price * 0.9
            else:
                p = price * 0.95
        else:
            p = price
    
    # 2. 浮動小数点の計算誤差を考慮しない比較
    if p == 8000.0:
        print("Special price!")
        
    return p
interface giftItem {
  id: number,
  name: string,
  price: string,
  endTime: string, // 此处应该是时间戳，前端自己处理
  status: 1 | 0,
}

export interface ActivityWalletItemInterface {
  id: number,
  label: string,
  content: string,
  giftList: giftItem[],
}

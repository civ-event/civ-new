/** 根据 virtual_goods_reward / virtual_goods 计算角标百分比（与老 WAP +5% 一致） */
export function calcBonusPercent(virtualGoods, virtualGoodsReward) {
  const base = Number(virtualGoods) || 0;
  const bonus = Number(virtualGoodsReward) || 0;
  if (!base || !bonus) return 0;
  return Math.round((bonus / base) * 100);
}

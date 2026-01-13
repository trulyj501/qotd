
import { WordCard } from "./types";
import { EXTENDED_WORDS_POOL } from "./constants";

/**
 * API 키 없이 동작하도록 로컬 풀에서 무작위로 말씀을 가져오는 서비스입니다.
 */
export async function fetchDailyWords(): Promise<WordCard[]> {
  // 네트워크 지연을 시뮬레이션하여 자연스러운 UX 제공
  await new Promise(resolve => setTimeout(resolve, 800));

  // 로컬 풀에서 무작위로 5개를 선택하여 반환
  const shuffled = [...EXTENDED_WORDS_POOL].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 5);

  return selected.map((word, index) => ({
    ...word,
    id: `local-more-${Date.now()}-${index}`
  }));
}

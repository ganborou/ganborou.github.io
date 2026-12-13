/** Keep short prepositions/conjunctions attached to the following word. */
export function keepShortWords(text: string): string {
  return text.replace(/(?<![\p{L}\p{N}])(?:в|во|на|к|ко|с|со|у|о|об|обо|от|ото|до|из|изо|за|по|под|подо|над|надо|для|без|при|про|через|между|и|а|но|не|ни|of|in|the|on|at|to|for|with|a|an)[ \t]+(?=\S)/giu, match => match.trimEnd() + '\u00a0')
}

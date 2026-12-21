export default function shadowsTopicUrl(arg: { readonly locale: "en-US"; readonly topicId: number }): string {
    return `https://shadows.nintendo.com/${arg.locale}/topics/${arg.topicId}/index.html`;
}

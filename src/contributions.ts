import { callPath, context, type Call } from './catalog'

export const repositoryUrl = 'https://github.com/MaximilianAnzinger/c4p'
const newIssue = repositoryUrl + '/issues/new'
export const suggestCallUrl = newIssue + '?template=new-call.yml'

export function correctionUrl(call: Call) {
  const params = new URLSearchParams({
    template: 'correct-call.yml',
    title: 'Correction · ' + context(call).name + ' · ' + call.title,
    call: 'https://maximiliananzinger.github.io/c4p' + callPath(call),
  })
  return newIssue + '?' + params
}

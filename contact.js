import {sendProjectInquiry} from './contact-delivery.js'

const form = document.querySelector('#request')
const fields = form.elements
const find = selector => form.querySelector(selector)
const inputs = find('#inquiry-fields')
const summary = find('#draft')
const heading = find('#summary-title')
const send = find('#send-request')
const edit = find('#edit-request')
const restart = find('#new-request')
const error = find('#send-error')
const status = find('#send-status')
const copyStatus = find('#copy-status')
const topics = JSON.parse(form.dataset.briefs)
const aliases = JSON.parse(form.dataset.services)
const params = new URLSearchParams(location.search)
const service = params.get('service')
const initial = params.get('topic') || (params.get('request') === 'demo'
  ? (service && service !== 'zoho' ? 'demo' : 'zoho-demo')
  : Object.hasOwn(aliases, service) ? aliases[service] : 'any')
const notes = new Map()
let topic = Object.hasOwn(topics, initial) ? initial : 'any'
let lastSent = 0
let brief = ''
let request = null
let sending = false

function paint(key) {
  topic = key
  const data = topics[key]
  fields.work.value = data.kind
  document.querySelector('[data-request-title]').textContent = data.title
  const label = document.createElement('strong')
  label.textContent = data.label
  document.querySelector('[data-agenda]').replaceChildren(label, ...data.agenda.map(text => {
    const paragraph = document.createElement('p')
    paragraph.textContent = text
    return paragraph
  }))
  find('[data-need]').textContent = data.question
  fields.apps.placeholder = data.sample
  fields.need.value = notes.get(key) || ''
  fields.need.setCustomValidity('')
}

function reset() {
  form.reset()
  notes.clear()
  for (const field of [fields.apps, fields.need, fields.email]) {
    field.value = ''
    field.setCustomValidity('')
  }
  request = null
  brief = ''
  find('#summary-fields').replaceChildren()
  paint('any')
  showForm()
  find('[data-draft-status]').textContent = 'Draft cleared.'
}

function showForm() {
  summary.hidden = true
  inputs.hidden = false
  form.setAttribute('aria-labelledby', 'brief-title')
  form.setAttribute('aria-describedby', 'brief-note')
  fields.work.focus()
}

function focusSummary() {
  heading.focus({preventScroll:true})
  heading.scrollIntoView({block:'start'})
}

function toggleBusy(busy) {
  sending = busy
  form.setAttribute('aria-busy', String(busy))
  for (const control of form.elements) control.disabled = busy
  send.textContent = busy ? 'Sending…' : 'Send request'
  status.textContent = busy ? 'Please keep this page open while we send your request.' : ''
}

function showError(message) {
  error.hidden = false
  error.textContent = message
  error.focus()
}

fields.work.addEventListener('change', () => {
  const key = fields.work.value
  paint(topics[initial]?.kind === key ? initial : key)
})
form.addEventListener('input', event => {
  find('[data-draft-status]').textContent = ''
  event.target.setCustomValidity('')
  if (event.target === fields.need) notes.set(topic, fields.need.value)
})
find('[data-clear-brief]').addEventListener('click', reset)
edit.addEventListener('click', showForm)
restart.addEventListener('click', reset)

form.addEventListener('submit', event => {
  event.preventDefault()
  if (sending || inputs.hidden) return
  for (const field of [fields.apps, fields.need]) {
    if (!field.value.trim()) {
      field.setCustomValidity('Please include a brief description.')
      field.reportValidity()
      return
    }
  }
  const {label, question, agenda} = topics[topic]
  const email = fields.email.value.trim()
  const apps = fields.apps.value.trim()
  const need = fields.need.value.trim()
  const items = [
    ['Topic', label], ['Apps and platforms', apps], [question, need],
    ['Review agenda', agenda.join('\n\n')], ['Reply to', email],
  ]
  find('#summary-fields').replaceChildren(...items.flatMap(([key, value]) => {
    const term = document.createElement('dt')
    const answer = document.createElement('dd')
    term.textContent = key
    answer.textContent = value
    return [term, answer]
  }))
  brief = items.map(([key, value]) => key + '\n' + value).join('\n\n')
  request = {
    service: label, email, demo: topic === 'zoho-demo',
    name: 'Website visitor', company: 'Not provided',
    message: brief,
  }
  inputs.hidden = true
  summary.hidden = false
  form.setAttribute('aria-labelledby', 'summary-title')
  form.setAttribute('aria-describedby', 'summary-note')
  heading.textContent = 'Review your request'
  find('#summary-note').textContent = 'Check your details before sending. We’ll email you to arrange a time.'
  error.hidden = restart.hidden = true
  send.hidden = edit.hidden = false
  copyStatus.textContent = ''
  focusSummary()
})

send.addEventListener('click', async () => {
  if (!request || sending || summary.hidden) return
  if (fields.website.value) return showError('Please refresh the page and try again.')
  if (Date.now() - lastSent < 30000) return showError('Your last request was sent. Please wait a moment before sending another.')
  toggleBusy(true)
  error.hidden = true
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    await sendProjectInquiry(request, {signal: controller.signal})
    document.dispatchEvent(new Event('jt:inquiry-sent'))
    lastSent = Date.now()
    request = null
    notes.clear()
    send.hidden = edit.hidden = true
    restart.hidden = false
    heading.textContent = 'Your request was sent.'
    find('#summary-note').textContent = 'We’ll reply to the email address below to arrange your call. You can keep a copy for your records.'
    focusSummary()
  } catch (cause) {
    showError(cause.name === 'AbortError'
      ? 'We couldn’t confirm delivery. Please email us before trying again.'
      : cause.status === 429
        ? 'The email service is busy. Please try again in a few minutes or email us directly.'
        : 'We couldn’t send your request. Your details are still here. Please try again or email us directly.')
  } finally {
    clearTimeout(timer)
    toggleBusy(false)
  }
})

find('#copy-request').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(brief)
    copyStatus.textContent = 'Request copied.'
  } catch {
    copyStatus.textContent = 'Please select and copy the details above or download your request.'
  }
})
find('#download-request').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([brief], {type:'text/plain;charset=utf-8'}))
  const link = document.createElement('a')
  link.href = url
  link.download = 'JuverTech-request.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
})
paint(topic)
toggleBusy(false)

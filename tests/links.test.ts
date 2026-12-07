import assert from 'node:assert/strict'
import test from 'node:test'
import { colorMessage, configurationMessage, generalMessage, phone, whatsApp } from '../src/lib/links.ts'

test('WhatsApp uses the approved number and encodes the approved default message', () => {
  const url = new URL(whatsApp())
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/' + phone)
  assert.equal(url.searchParams.get('text'), generalMessage)
})

test('product and color links retain the selected option', () => {
  for (const name of ['Radio', 'Hybrid', 'Connect'] as const) {
    assert.match(new URL(whatsApp(configurationMessage(name))).searchParams.get('text') ?? '', new RegExp('Exper ' + name))
  }
  assert.equal(new URL(whatsApp(colorMessage('Azul metálico'))).searchParams.get('text'), 'Olá! Conheci os capacetes Exper pelo site e gostaria de saber mais sobre a cor Azul metálico.')
  assert.equal(colorMessage(), 'Olá! Gostaria de conhecer as opções de cores dos capacetes Exper.')
})

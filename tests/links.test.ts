import assert from 'node:assert/strict'
import test from 'node:test'
import { colorMessage, configurationMessage, displayPhone, generalMessage, phone, purchaseMessage, whatsApp } from '../src/lib/links.ts'

test('WhatsApp uses the approved number and encodes the approved default message', () => {
  const url = new URL(whatsApp())
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/5511992531344')
  assert.equal(displayPhone, '(11) 99253-1344')
  assert.equal(url.searchParams.get('text'), generalMessage)
})

test('purchase links identify the configuration and include the color only when selected', () => {
  for (const [name, system] of [
    ['Radio', 'rádio HT'],
    ['Hybrid', 'rádio HT e Bluetooth'],
    ['Connect', 'rádio HT, Bluetooth e intercomunicação'],
  ] as const) {
    const expected = `Olá! Vim pelo site da Exper e gostaria de adquirir um capacete Exper ${name}, com sistema de comunicação via ${system}`
    const plain = new URL(whatsApp(purchaseMessage(name)))
    const customized = new URL(whatsApp(purchaseMessage(name, 'Verde')))
    assert.equal(plain.pathname, '/' + phone)
    assert.equal(plain.searchParams.get('text'), expected + '.')
    assert.equal(customized.searchParams.get('text'), expected + ', na cor Verde.')
  }
})

test('product and color links retain the selected option', () => {
  for (const name of ['Radio', 'Hybrid', 'Connect'] as const) {
    assert.match(new URL(whatsApp(configurationMessage(name))).searchParams.get('text') ?? '', new RegExp('Exper ' + name))
  }
  assert.equal(new URL(whatsApp(colorMessage('Azul metálico'))).searchParams.get('text'), 'Olá! Conheci os capacetes Exper pelo site e gostaria de saber mais sobre a cor Azul metálico.')
  assert.equal(colorMessage(), 'Olá! Gostaria de conhecer as opções de cores dos capacetes Exper.')
})

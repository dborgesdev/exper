export const phone = "5511992531344";
export const displayPhone = phone.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
export const instagram = "https://www.instagram.com/experaviacao/";
export const generalMessage =
  "Olá! Conheci os capacetes Exper pelo site e gostaria de saber mais sobre as configurações disponíveis.";
export type Configuration = "Radio" | "Hybrid" | "Connect";

const communication: Record<Configuration, string> = {
  Radio: "rádio HT",
  Hybrid: "rádio HT e Bluetooth",
  Connect: "rádio HT, Bluetooth e intercomunicação",
};

export function purchaseMessage(name: Configuration, color?: string) {
  const finish = color ? `, na cor ${color}` : "";
  return `Olá! Vim pelo site da Exper e gostaria de adquirir um capacete Exper ${name}, com sistema de comunicação via ${communication[name]}${finish}.`;
}

export function whatsApp(message = generalMessage) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function configurationMessage(name: Configuration) {
  return `Olá! Conheci o Exper ${name} pelo site e gostaria de saber mais sobre essa configuração.`;
}

export function colorMessage(name?: string) {
  return name
    ? `Olá! Conheci os capacetes Exper pelo site e gostaria de saber mais sobre a cor ${name}.`
    : "Olá! Gostaria de conhecer as opções de cores dos capacetes Exper.";
}

export const navigation = [
  ["Capacetes", "#configuracoes"],
  ["Tecnologia", "#tecnologia"],
  ["Aplicações", "#aplicacoes"],
  ["A Exper", "#sobre"],
  ["FAQ", "#duvidas"],
] as const;

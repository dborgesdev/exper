export const phone = "5511992531344";
export const instagram = "https://www.instagram.com/experaviacao/";
export const generalMessage =
  "Olá! Conheci os capacetes Exper pelo site e gostaria de saber mais sobre as configurações disponíveis.";
export type Configuration = "Radio" | "Hybrid" | "Connect";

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

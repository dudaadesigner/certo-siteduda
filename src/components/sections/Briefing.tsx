import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Palette, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/logo.png";

const personalityOptions = [
  "Alegre", "Básico", "Confiável", "Casual", "Chamativa", "Conservadora",
  "Discreta", "Delicada", "Determinada", "Extrovertida", "Elegante", "Forte",
  "Feliz", "Intuitiva", "Inovadora", "Líder", "Moderna", "Ousada",
  "Promissora", "Romântica", "Sensível", "Séria", "Tranquila", "Tradicional"
];

const productsOptions = [
  "Logo", "Cartão de visita", "Papelaria", "Embalagens", "Uniformes",
  "Posts para redes sociais", "Cardápio/Menu", "Banners", "Site/Web",
  "Canecas/Brindes", "Etiquetas", "Outros materiais"
];

export const Briefing = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedPersonalities, setSelectedPersonalities] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const { toast } = useToast();

  const handlePersonalityToggle = (personality: string) => {
    setSelectedPersonalities(prev =>
      prev.includes(personality)
        ? prev.filter(p => p !== personality)
        : [...prev, personality]
    );
  };

  const handleProductToggle = (product: string) => {
    setSelectedProducts(prev =>
      prev.includes(product)
        ? prev.filter(p => p !== product)
        : [...prev, product]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = {
      nome: (form.querySelector('#nome') as HTMLInputElement).value,
      sobrenome: (form.querySelector('#sobrenome') as HTMLInputElement).value,
      telefone: (form.querySelector('#telefone') as HTMLInputElement).value,
      email: (form.querySelector('#email') as HTMLInputElement).value,
      redeSocial: (form.querySelector('#rede-social') as HTMLInputElement).value,
      nomeTagline: (form.querySelector('#nome-tagline') as HTMLInputElement).value,
      significadoNome: (form.querySelector('#significado-nome') as HTMLTextAreaElement).value,
      sobreEmpresa: (form.querySelector('#sobre-empresa') as HTMLTextAreaElement).value,
      auxiliarBriefing: (form.querySelector('#auxiliar-briefing') as HTMLTextAreaElement).value,
      concorrentes: (form.querySelector('#concorrentes') as HTMLTextAreaElement).value,
      missao: (form.querySelector('#missao') as HTMLTextAreaElement).value,
      personalidades: selectedPersonalities,
      tresRelevantes: (form.querySelector('#tres-relevantes') as HTMLInputElement).value,
      publicoAlvo: (form.querySelector('#publico-alvo') as HTMLTextAreaElement).value,
      sentimento: (form.querySelector('#sentimento') as HTMLTextAreaElement).value,
      simbolo: (form.querySelector('#simbolo') as HTMLTextAreaElement).value,
      paletaCores: (form.querySelector('#paleta-cores') as HTMLTextAreaElement).value,
      corNao: (form.querySelector('#cor-nao') as HTMLInputElement).value,
      atributos: (form.querySelector('#atributos') as HTMLTextAreaElement).value,
      fotoMarca: (form.querySelector('#foto-marca') as HTMLTextAreaElement).value,
      infosMateriais: (form.querySelector('#infos-materiais') as HTMLTextAreaElement).value,
      destaques: (form.querySelector('#destaques') as HTMLTextAreaElement).value,
      titulosConteudo: (form.querySelector('#titulos-conteudo') as HTMLTextAreaElement).value,
      produtos: selectedProducts,
      musica: (form.querySelector('#musica') as HTMLInputElement).value,
      adicional: (form.querySelector('#adicional') as HTMLTextAreaElement).value,
      // Honeypot field for bot detection
      _hp_website: (form.querySelector('#_hp_website') as HTMLInputElement)?.value || "",
    };

    try {
      const { data, error } = await supabase.functions.invoke('send-briefing', {
        body: formData
      });

      if (error) throw error;

      setIsSubmitted(true);
      toast({
        title: "Briefing enviado com sucesso!",
        description: "Muito obrigada! Agora vá tomar um cafézinho e relaxar. Entrarei em contato em breve.",
      });
    } catch (error: any) {
      console.error("Error sending briefing:", error);
      // Check for rate limit error
      const errorMessage = error?.message?.includes("429") || error?.code === "RATE_LIMIT_EXCEEDED"
        ? "Muitas tentativas. Aguarde 1 hora antes de tentar novamente."
        : "Ocorreu um erro ao enviar o briefing. Tente novamente.";
      
      toast({
        title: "Erro ao enviar",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setSelectedPersonalities([]);
    setSelectedProducts([]);
  };

  if (isSubmitted) {
    return (
      <section id="briefing" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center"
          >
            <div className="w-20 h-20 bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-accent" />
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Briefing Recebido!
            </h3>
            <p className="text-muted-foreground mb-4 font-light">
              Muito obrigada! Agora vai tomar um cafézinho e relaxar, caso surja alguma dúvida durante o processo entrarei em contato.
            </p>
            <p className="text-muted-foreground mb-8 font-light">
              Chegou a minha vez de adentrar nesse projeto e mergulhar nesse universo que compreende transmitir visualmente a essência da sua empresa. Obrigada pela confiança.
            </p>
            <Button variant="outline" onClick={resetForm}>
              Enviar outro briefing
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="briefing" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <img src={logo} alt="Duda Graphic Design" className="h-16 mx-auto mb-8" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-foreground tracking-wider">
            BRIEFING <span className="text-accent font-semibold">IDENTIDADE VISUAL</span>
          </h2>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-muted p-8 md:p-12 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Honeypot field - hidden from users, only bots fill this */}
              <div className="absolute -left-[9999px] opacity-0 pointer-events-none" aria-hidden="true">
                <label htmlFor="_hp_website">Website</label>
                <input 
                  type="text" 
                  id="_hp_website" 
                  name="_hp_website" 
                  tabIndex={-1} 
                  autoComplete="off"
                />
              </div>
              
              {/* Dados pessoais */}
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome *</Label>
                    <Input id="nome" required placeholder="Nome" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sobrenome">Sobrenome</Label>
                    <Input id="sobrenome" placeholder="Sobrenome" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone *</Label>
                    <Input id="telefone" required placeholder="(00) 00000-0000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail *</Label>
                    <Input id="email" type="email" required placeholder="seu@email.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rede-social">Qual o link da sua principal rede social?</Label>
                  <Input id="rede-social" placeholder="https://instagram.com/suamarca" />
                </div>
              </div>

              {/* Sobre a marca */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nome-tagline">
                    Me diga o nome e a tagline da sua marca - escreva com a grafia correta.
                  </Label>
                  <p className="text-xs text-muted-foreground">ex: Duda - designer gráfica</p>
                  <Input id="nome-tagline" placeholder="Nome - tagline" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="significado-nome">
                    O que esse nome significa para você? Por que a empresa tem esse nome? Existe alguma simbologia ou história? Me conte de forma sucinta
                  </Label>
                  <Textarea id="significado-nome" rows={4} placeholder="Conte a história do nome..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sobre-empresa">
                    Do que se trata sua empresa? O que ela faz ou quais serviços ela presta? Me defina resumidamente.
                  </Label>
                  <Textarea id="sobre-empresa" rows={4} placeholder="Descreva sua empresa..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="auxiliar-briefing">
                    Além de você, há mais alguém que deveria te auxiliar no preenchimento do briefing?
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Lembrando que quem faz parte da aprovação do projeto é quem faz parte do processo. Caso tenha alguém, preencham juntos pois toda informação é válida.
                  </p>
                  <Textarea id="auxiliar-briefing" rows={3} placeholder="Responda aqui..." />
                </div>
              </div>

              {/* Concorrentes e missão */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="concorrentes">
                    Quais são os concorrentes da sua empresa? Coloque o Instagram e descreva sobre se achar necessário.
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Lembre-se, por melhor que seja a relação do mercado precisamos entender como seu concorrente se posiciona para evitar comunicações extremamente semelhantes.
                  </p>
                  <Textarea id="concorrentes" rows={4} placeholder="@concorrente1, @concorrente2..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="missao">
                    Qual a maior missão da sua empresa hoje? Cite palavras-chave que representam sua empresa
                  </Label>
                  <Textarea id="missao" rows={3} placeholder="Missão e palavras-chave..." />
                </div>
              </div>

              {/* Personalidade da marca */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-3">
                  <Label>
                    Se a sua empresa fosse uma pessoa como ela seria? Escolha quantas opções julgar necessário:
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {personalityOptions.map((option) => (
                      <div
                        key={option}
                        onClick={() => handlePersonalityToggle(option)}
                        className={`px-3 py-2 rounded-sm border cursor-pointer text-sm text-center transition-colors ${
                          selectedPersonalities.includes(option)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-border hover:border-accent"
                        }`}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Selecionados: {selectedPersonalities.length}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tres-relevantes">
                    Dessas palavras que você escolheu, cite 3 que você considera mais relevante.
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Lembrando que eles serão cruciais na representação de imagem da sua marca.
                  </p>
                  <Input id="tres-relevantes" placeholder="Ex: Elegante, Moderna, Inovadora" />
                </div>
              </div>

              {/* Público e sentimentos */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="publico-alvo">
                    Qual o gênero do seu público alvo? Qual a faixa etária e classe social?
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    ex: adolescentes, jovens, adultos, idosos, empresas e etc.
                  </p>
                  <Textarea id="publico-alvo" rows={3} placeholder="Descreva seu público..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sentimento">
                    Quando eles olharem para sua marca, o que você espera que eles sintam?
                  </Label>
                  <Textarea id="sentimento" rows={3} placeholder="Descreva o sentimento..." />
                </div>
              </div>

              {/* Símbolo e cores */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="simbolo">
                    Sua marca necessita de algum símbolo? Se sim, descreva o que poderia ser e o porquê.
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Caso seja marca pessoal, tem interesse que o símbolo seja composto com as iniciais?
                  </p>
                  <Textarea id="simbolo" rows={3} placeholder="Descreva o símbolo desejado..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paleta-cores">
                    Há alguma paleta de cores que você se identifica e considera importante ter na sua marca?
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    O Pinterest é um bom lugar para buscar referências. Descreva as cores ou envie links de referência.
                  </p>
                  <Textarea id="paleta-cores" rows={3} placeholder="Descreva as cores ou cole links..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cor-nao">
                    Existe alguma cor que não gostaria (de maneira alguma) que estivesse presente no seu projeto?
                  </Label>
                  <Input id="cor-nao" placeholder="Ex: Vermelho, Rosa..." />
                </div>
              </div>

              {/* Atributos visuais */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="atributos">
                    Pensando na imagem literal do projeto, quais atributos e adjetivos você acredita que estão alinhados com a proposta da empresa?
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Ex: minimalista, delicada, divertida (Lembre-se que o conceito de clean é oposto ao conceito de over, por ex.)
                  </p>
                  <Textarea id="atributos" rows={3} placeholder="Descreva os atributos visuais..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="foto-marca">
                    Se pudesse definir sua marca em uma foto/imagem, qual seria? Descreva ou cole o link.
                  </Label>
                  <Textarea id="foto-marca" rows={2} placeholder="Descreva a imagem ou cole um link..." />
                </div>
              </div>

              {/* Informações para materiais */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="infos-materiais">
                    Descreva as informações como telefone, Instagram, endereço e e-mail que estarão presentes nos materiais da marca.
                  </Label>
                  <Textarea id="infos-materiais" rows={4} placeholder="Telefone: ..., Instagram: @..., E-mail: ..., Endereço: ..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="destaques">
                    Quais destaques você possui no Instagram ou quais a marca pretende ter?
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Escreva todos na grafia correta e no máximo 5. Se pudesse optar por escrita ou elementos visuais (estampas, ícones, texturas...), qual prefere?
                  </p>
                  <Textarea id="destaques" rows={3} placeholder="Liste os destaques..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="titulos-conteudo">
                    Escreva 03 títulos de conteúdo que você poderia postar no Instagram.
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Por exemplo no ramo de arquitetura: 1. Como escolher o papel de parede ideal, 2. Um pouco sobre mim, 3. Porque escolhi arquitetura?
                  </p>
                  <Textarea id="titulos-conteudo" rows={3} placeholder="1. ..., 2. ..., 3. ..." />
                </div>
              </div>

              {/* Produtos */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-3">
                  <Label>
                    Escolha os produtos em que a identidade visual será aplicada.
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Exemplo: na web, em impressões, embalagens, cartão de visita, canecas, uniformes e etc.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {productsOptions.map((product) => (
                      <div key={product} className="flex items-center space-x-2">
                        <Checkbox
                          id={`product-${product}`}
                          checked={selectedProducts.includes(product)}
                          onCheckedChange={() => handleProductToggle(product)}
                        />
                        <label
                          htmlFor={`product-${product}`}
                          className="text-sm text-foreground cursor-pointer"
                        >
                          {product}
                        </label>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Selecionados: {selectedProducts.length}
                  </p>
                </div>
              </div>

              {/* Extras */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="musica">
                    Me diz uma ou mais músicas que eu possa ouvir durante o processo e que me inspire a adentrar no universo da marca :)
                  </Label>
                  <Input id="musica" placeholder="Nome da música - Artista" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adicional">
                    E para finalizar, fique à vontade para dizer qualquer informação adicional
                  </Label>
                  <Textarea id="adicional" rows={4} placeholder="Informações adicionais..." />
                </div>
              </div>

              <Button
                type="submit"
                variant="hero"
                size="xl"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar <Send size={18} className="ml-2" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

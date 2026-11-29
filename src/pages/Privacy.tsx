import Seo from "@/components/Seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/site";

const Privacy = () => (
  <>
    <Seo
      title="Política de privacidade | C3 Surgical Market"
      description="Saiba como a C3 Surgical Market trata dados de contato, cookies e informações de navegação."
      path="/politica-de-privacidade"
    />

    <section className="bg-paper pt-24 md:pt-32">
      <div className="container-wide pb-14 pt-8 md:pb-20">
        <Breadcrumbs
          items={[{ label: "Início", href: "/" }, { label: "Política de privacidade" }]}
        />
        <div className="max-w-3xl">
          <p className="eyebrow">Privacidade</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Política de privacidade
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Esta página explica, de forma objetiva, como a C3 Surgical Market trata
            as informações que você compartilha ao navegar e entrar em contato.
          </p>
          <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
            Última atualização: novembro de 2026
          </p>
        </div>
      </div>
    </section>

    <section className="bg-white py-14 md:py-20">
      <div className="container-wide">
        <div className="prose-c3 mx-auto max-w-3xl">
          <h2>1. Quem somos</h2>
          <p>
            A C3 Surgical Market é uma distribuidora de instrumentais, implantes e
            biomateriais cirúrgicos. O site institucional tem como objetivo apresentar
            o portfólio e facilitar o contato comercial com hospitais, clínicas e
            profissionais da saúde.
          </p>
          <p>
            Endereço: {siteConfig.address.street}, {siteConfig.address.district},{" "}
            {siteConfig.address.city}/{siteConfig.address.state}, CEP{" "}
            {siteConfig.address.zip}. E-mail:{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>

          <h2>2. Dados compartilhados por você</h2>
          <p>
            O formulário de orçamento deste site não envia dados para um servidor da
            C3. Ele apenas organiza as informações que você preenche e abre uma
            conversa no WhatsApp com a mensagem pronta. A partir desse momento, o
            tratamento acontece na plataforma WhatsApp, sujeita às políticas do
            próprio serviço.
          </p>
          <p>
            Ao falar com a equipe por WhatsApp, telefone ou e-mail, você pode
            compartilhar dados como nome, instituição, cidade, especialidade,
            produto de interesse e conteúdo da mensagem. Esses dados são usados
            exclusivamente para atender à sua solicitação comercial.
          </p>

          <h2>3. Cookies e medição de audiência</h2>
          <p>
            O site utiliza o Google Analytics 4 somente após o seu consentimento.
            Antes disso, a medição permanece desativada. Quando autorizado, o Google
            Analytics pode registrar cookies e informações de navegação, como páginas
            visitadas, origem do acesso e tipo de dispositivo, para ajudar a melhorar
            o conteúdo e a experiência do site.
          </p>
          <p>
            Você pode recusar ou alterar o consentimento a qualquer momento em
            “Preferências de cookies”, no rodapé do site. A recusa não impede o uso
            das páginas nem o contato comercial.
          </p>

          <h2>4. Compartilhamento</h2>
          <p>
            A C3 não vende dados pessoais. As informações podem transitar por
            prestadores de infraestrutura e comunicação necessários ao funcionamento
            do site e ao atendimento, como serviços de hospedagem e o próprio
            WhatsApp. O uso desses serviços está sujeito às políticas dos respectivos
            fornecedores.
          </p>

          <h2>5. Seus direitos</h2>
          <p>
            Nos termos da Lei Geral de Proteção de Dados (LGPD), você pode solicitar
            informações sobre o tratamento dos seus dados, bem como a correção,
            atualização ou exclusão de dados que estejam sob responsabilidade da C3.
            Para exercer esses direitos, entre em contato pelo e-mail{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>

          <h2>6. Segurança e retenção</h2>
          <p>
            A C3 adota medidas razoáveis para proteger as informações recebidas e
            mantém os dados apenas pelo tempo necessário ao atendimento da
            solicitação e ao cumprimento de obrigações legais ou comerciais.
          </p>

          <h2>7. Contato</h2>
          <p>
            Dúvidas sobre esta política podem ser encaminhadas para{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> ou pelo
            WhatsApp comercial {siteConfig.whatsapp.display}.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default Privacy;

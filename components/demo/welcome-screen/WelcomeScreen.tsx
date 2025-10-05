/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import './WelcomeScreen.css';
import { useTools, Template } from '../../../lib/state';

const welcomeContent: Record<Template, { title: string; description: string; prompts: string[] }> = {
  'customer-support': {
    title: 'Atendimento ao Cliente',
    description: 'Atenda solicitações de clientes e veja como as chamadas de função podem automatizar tarefas.',
    prompts: [
      'Eu gostaria de devolver um item.',
      'Qual é o status do meu pedido?',
      'Posso falar com um atendente?',
    ],
  },
  'personal-assistant': {
    title: 'Assistente Pessoal',
    description: 'Gerencie sua agenda, envie e-mails e defina lembretes.',
    prompts: [
      'Crie um evento na agenda para uma reunião amanhã às 10h.',
      'Envie um e-mail para jane@example.com.',
      'Defina um lembrete para comprar leite.',
    ],
  },
  'navigation-system': {
    title: 'Sistema de Navegação',
    description: 'Encontre rotas, lugares por perto e receba informações de trânsito.',
    prompts: [
      'Encontre uma rota até a cafeteria mais próxima.',
      'Existe algum parque por perto?',
      'Como está o trânsito no caminho para o aeroporto?',
    ],
  },
};

const WelcomeScreen: React.FC = () => {
  const { template, setTemplate } = useTools();
  const { title, description, prompts } = welcomeContent[template];
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="title-container">
          <span className="welcome-icon">mic</span>
          <div className="title-selector">
            <select value={template} onChange={(e) => setTemplate(e.target.value as Template)} aria-label="Selecionar um modelo">
              <option value="customer-support">Atendimento ao Cliente</option>
              <option value="personal-assistant">Assistente Pessoal</option>
              <option value="navigation-system">Sistema de Navegação</option>
            </select>
            <span className="icon">arrow_drop_down</span>
          </div>
        </div>
        <p>{description}</p>
        <div className="example-prompts">
          {prompts.map((prompt, index) => (
            <div key={index} className="prompt">{prompt}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;

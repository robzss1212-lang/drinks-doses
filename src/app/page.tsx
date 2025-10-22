'use client'

import { useState } from 'react'
import { MessageCircle, Check } from 'lucide-react'

interface Drink {
  id: string
  name: string
  ingredients: string
  description: string
  origin: string
  image: string
}

const drinks: Drink[] = [
  {
    id: 'caipirinha',
    name: 'Caipirinha',
    ingredients: 'Cachaça, limão e açúcar',
    description: 'O drink mais brasileiro de todos, criado no interior de São Paulo.',
    origin: 'Originalmente criada como remédio para gripe, tornou-se símbolo nacional.',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop'
  },
  {
    id: 'caipiroska',
    name: 'Caipiroska',
    ingredients: 'Vodka, limão e açúcar',
    description: 'Versão internacional da caipirinha, com vodka no lugar da cachaça.',
    origin: 'Criada no Brasil nos anos 90, conquistou o mundo pela suavidade.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop'
  },
  {
    id: 'mojito',
    name: 'Mojito',
    ingredients: 'Rum, hortelã, limão e água com gás',
    description: 'Clássico cubano refrescante, perfeito para dias quentes.',
    origin: 'Drink tradicional de Cuba, popularizado por Ernest Hemingway.',
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&h=300&fit=crop'
  },
  {
    id: 'cuba-libre',
    name: 'Cuba Libre',
    ingredients: 'Rum, coca e limão',
    description: 'Combinação simples e saborosa que conquistou o mundo.',
    origin: 'Criado em Cuba no início do século XX, símbolo de liberdade.',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop'
  },
  {
    id: 'tequila-collins',
    name: 'Tequila Collins',
    ingredients: 'Tequila, limão, açúcar e soda',
    description: 'Versão mexicana do clássico Tom Collins, refrescante e cítrica.',
    origin: 'Variação moderna que combina tradição mexicana com técnica clássica.',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop'
  },
  {
    id: 'verao-43',
    name: 'Verão 43',
    ingredients: 'Licor 43, Sprite e limão',
    description: 'Drink doce e refrescante, perfeito para o verão brasileiro.',
    origin: 'Criação brasileira que valoriza o licor espanhol Licor 43.',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop'
  },
  {
    id: 'whisky',
    name: 'Whisky',
    ingredients: 'Dose tradicional',
    description: 'Clássico atemporal, apreciado puro ou com gelo.',
    origin: 'Destilado milenar, símbolo de sofisticação e tradição.',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&h=300&fit=crop'
  }
]

export default function DrinksAndDoses() {
  const [selectedDrinks, setSelectedDrinks] = useState<string[]>([])
  const [clientName, setClientName] = useState('')
  const [expandedCard, setExpandedCard] = useState<string | null>(null)

  const toggleDrinkSelection = (drinkId: string) => {
    setSelectedDrinks(prev => 
      prev.includes(drinkId) 
        ? prev.filter(id => id !== drinkId)
        : [...prev, drinkId]
    )
  }

  const handleQuoteRequest = () => {
    if (!clientName.trim() || selectedDrinks.length === 0) {
      alert('Por favor, digite seu nome e selecione pelo menos um drink.')
      return
    }

    const selectedDrinkNames = selectedDrinks.map(id => 
      drinks.find(drink => drink.id === id)?.name
    ).filter(Boolean)

    const message = `Solicitação de Orçamento - 2025 Drinks & Doses
Atendente: Arthur Couto
Cliente: ${clientName}
Drinks e Doses selecionados:
${selectedDrinkNames.map(name => `- ${name}`).join('\n')}

📍 Enviado através do cardápio interativo.`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/5591993805497?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-[#0B1A2D] text-white font-inter">
      {/* Header */}
      <header className="text-center py-16 px-4 bg-gradient-to-b from-[#0B1A2D] to-[#1C2B3F]">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
          Drinks & Doses
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Experiências únicas criadas por Arthur Couto
        </p>
      </header>

      {/* Drinks Grid */}
      <section className="px-4 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {drinks.map((drink) => (
            <div
              key={drink.id}
              className="bg-[#1C2B3F] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-3xl hover:scale-105 hover:border-gray-600"
            >
              <div className="relative">
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <label className="flex items-center space-x-2 bg-black/70 backdrop-blur-sm rounded-full px-4 py-2 cursor-pointer border border-gray-600">
                    <input
                      type="checkbox"
                      checked={selectedDrinks.includes(drink.id)}
                      onChange={() => toggleDrinkSelection(drink.id)}
                      className="w-4 h-4 text-blue-400 bg-gray-800 border-gray-600 rounded focus:ring-blue-400 focus:ring-2"
                    />
                    <span className="text-sm font-medium text-white">Selecionar</span>
                  </label>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {drink.name}
                </h3>
                <p className="text-gray-300 mb-4 text-lg">
                  {drink.ingredients}
                </p>
                
                <button
                  onClick={() => setExpandedCard(expandedCard === drink.id ? null : drink.id)}
                  className="text-blue-400 font-medium hover:text-blue-300 transition-all duration-200 hover:underline"
                >
                  {expandedCard === drink.id ? 'Ver menos' : 'Ver mais'}
                </button>
                
                {expandedCard === drink.id && (
                  <div className="mt-4 p-4 bg-[#0B1A2D] rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-300 mb-3">
                      <strong className="text-white">Descrição:</strong> {drink.description}
                    </p>
                    <p className="text-sm text-gray-300">
                      <strong className="text-white">Origem:</strong> {drink.origin}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote Section */}
      <section className="px-4 py-16 max-w-2xl mx-auto">
        <div className="bg-[#1C2B3F] border border-gray-700 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-3xl font-bold mb-8 text-center text-white">
            Solicitar Orçamento
          </h2>
          
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3 text-gray-300">
              Seu nome:
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Digite seu nome"
              className="w-full px-4 py-3 bg-[#0B1A2D] border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder-gray-400"
            />
          </div>

          {selectedDrinks.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3 text-gray-300">
                Drinks selecionados:
              </h3>
              <div className="space-y-2">
                {selectedDrinks.map(drinkId => {
                  const drink = drinks.find(d => d.id === drinkId)
                  return (
                    <div key={drinkId} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-gray-300">{drink?.name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <button
            onClick={handleQuoteRequest}
            disabled={!clientName.trim() || selectedDrinks.length === 0}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Solicitar Orçamento via WhatsApp</span>
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#1C2B3F] border-t border-gray-700 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-white">Sobre Arthur Couto</h2>
          <div className="text-lg leading-relaxed text-gray-300 space-y-4">
            <p>
              Arthur Couto iniciou sua carreira no <strong className="text-white">DiRocha Burguer & Beer</strong>, 
              onde desenvolveu sua paixão pela arte de criar experiências únicas através de cada drink.
            </p>
            <p>
              Residente em <strong className="text-white">Capanema-PA</strong>, Arthur hoje trabalha de forma independente, 
              especializando-se em eventos privados como festas e aniversários.
            </p>
            <p>
              Cada receita aqui representa um toque de exclusividade e equilíbrio, 
              transformando momentos especiais em memórias inesquecíveis através da arte da coquetelaria.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 text-center bg-[#0B1A2D]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-white">Contato</h2>
          <div className="flex items-center justify-center space-x-3 flex-wrap">
            <MessageCircle className="w-6 h-6 text-green-400" />
            <span className="text-lg text-gray-300">Fale com Arthur Couto no WhatsApp:</span>
            <a
              href="https://wa.me/5591993805497"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-medium text-white hover:text-green-400 transition-colors duration-200 underline"
            >
              +55 91 99380-5497
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-gray-700 bg-[#0B1A2D]">
        <p className="text-gray-400">
          © 2025 Drinks & Doses — Arthur Couto
        </p>
      </footer>
    </div>
  )
}
import React, { useEffect, useState } from "react";

// Associação de Eventos da Família Dantas
// App React single-file component (pronto para colar em um projeto Create React App / Vite)

export default function AssociacaoDantasApp() {
  // State
  const [events, setEvents] = useState([]);
  const [eventInput, setEventInput] = useState("");
  const [members, setMembers] = useState([]);
  const [nameInput, setNameInput] = useState("");

  const [cashBalance, setCashBalance] = useState(0);
  const [cashInput, setCashInput] = useState(0);

  const [history, setHistory] = useState(
    "Bem-vindos à história da família Dantas. Conte aqui fatos importantes, datas e memórias."
  );

  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");
  const [messageAuthor, setMessageAuthor] = useState("");

  // LocalStorage keys
  const LS_KEYS = {
    members: "dantas_members_v1",
    cash: "dantas_cash_v1",
    history: "dantas_history_v1",
    messages: "dantas_messages_v1",
  };

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const rawMembers = localStorage.getItem(LS_KEYS.members);
      const rawCash = localStorage.getItem(LS_KEYS.cash);
      const rawHistory = localStorage.getItem(LS_KEYS.history);
      const rawMessages = localStorage.getItem(LS_KEYS.messages);

      if (rawMembers) setMembers(JSON.parse(rawMembers));
      if (rawCash) setCashBalance(Number(JSON.parse(rawCash)));
      if (rawHistory) setHistory(JSON.parse(rawHistory));
      if (rawMessages) setMessages(JSON.parse(rawMessages));
    } catch (e) {
      console.error("Erro ao carregar dados locais:", e);
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem(LS_KEYS.members, JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.cash, JSON.stringify(cashBalance));
  }, [cashBalance]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.history, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.messages, JSON.stringify(messages));
  }, [messages]);

  // Handlers
  function addMember(e) {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setMembers((m) => [...m, { id: Date.now(), name: trimmed }]);
    setNameInput("");
  }

  function removeMember(id) {
    setMembers((m) => m.filter((x) => x.id !== id));
  }

  function updateCash(e) {
    e.preventDefault();
    const value = Number(cashInput);
    if (Number.isNaN(value)) return;
    setCashBalance((c) => +(c + value).toFixed(2));
    setCashInput(0);
  }

  function postMessage(e) {
    e.preventDefault();
    const text = messageInput.trim();
    const author = messageAuthor.trim() || "Sócio anônimo";
    if (!text) return;
    setMessages((msgs) => [
      { id: Date.now(), author, text, date: new Date().toISOString() },
      ...msgs,
    ]);
    setMessageInput("");
    setMessageAuthor("");
  }

  function clearAllData() {
    if (!confirm("Tem certeza que deseja apagar TODOS os dados locais? Esta ação não pode ser desfeita.")) return;
    setMembers([]);
    setCashBalance(0);
    setHistory("");
    setMessages([]);
    localStorage.removeItem(LS_KEYS.members);
    localStorage.removeItem(LS_KEYS.cash);
    localStorage.removeItem(LS_KEYS.history);
    localStorage.removeItem(LS_KEYS.messages);
  }

  // Small presentational helpers
  function formatCurrency(v) {
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  return (
    <div className="min-h-screen p-6 bg-[#f8f5f2] font-sans">
      <div className="max-w-6xl mx-auto shadow-lg rounded-2xl overflow-hidden">
        {/* Header */}
        <header className="flex items-center gap-4 justify-between p-6 bg-gradient-to-r from-[#7a4a2a] via-[#5c3a29] to-[#4b2e20] text-white">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Associação de Eventos</h1>
            <p className="text-sm opacity-90">Família Dantas</p>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase text-orange-100">Caixa</div>
            <div className="text-xl font-semibold">{formatCurrency(cashBalance)}</div>
          </div>
        </header>

        {/* Content grid */}
        <main className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-white">
          {/* Left column - Members */}
          <section className="md:col-span-1 p-4 rounded-lg bg-[#fffdfb] border border-[#ecdacd]">
            <h2 className="text-lg font-semibold mb-2 text-[#5b3318]">Sócios</h2>

            <form onSubmit={addMember} className="flex gap-2 mb-4">
              <input
                className="flex-1 rounded-md p-2 border border-[#e6d6c2]"
                placeholder="Nome do sócio"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
              <button
                className="px-3 rounded-md bg-[#ff7a00] text-white font-medium"
                type="submit"
              >
                Adicionar
              </button>
            </form>

            <ul className="space-y-2 max-h-64 overflow-auto pr-2">
              {members.length === 0 && (
                <li className="text-sm text-[#927a6a]">Nenhum sócio cadastrado.</li>
              )}
              {members.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between bg-[#fff7f1] p-2 rounded-md border border-[#f0d7c7]"
                >
                  <span className="font-medium">{m.name}</span>
                  <button
                    onClick={() => removeMember(m.id)}
                    className="text-sm text-[#7b3a21] hover:underline"
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 text-xs text-[#7b5a4b]">
              Sócios: <strong>{members.length}</strong>
            </div>
          </section>

          {/* Middle column - History & Cash controls */}
          <section className="md:col-span-1 p-4 rounded-lg bg-[#fffdfa] border border-[#ecdacd]">
            <h2 className="text-lg font-semibold mb-2 text-[#5b3318]">História da Família</h2>
            <textarea
              value={history}
              onChange={(e) => setHistory(e.target.value)}
              rows={8}
              className="w-full p-3 rounded-md border border-[#e6d6c2] mb-3 resize-none"
            />
            <div className="text-sm text-[#6b4d3b] mb-4">As edições são salvas automaticamente no navegador.</div>

            <h3 className="text-md font-semibold mb-2 text-[#5b3318]">Atualizar Caixa</h3>
            <form onSubmit={updateCash} className="flex gap-2">
              <input
                type="number"
                step="0.01"
                className="flex-1 p-2 rounded-md border border-[#e6d6c2]"
                value={cashInput}
                onChange={(e) => setCashInput(e.target.value)}
                placeholder="(+ para entrada, - para saída)"
              />
              <button className="px-3 rounded-md bg-[#7a4a2a] text-white" type="submit">
                Atualizar
              </button>
            </form>

            <div className="mt-3 text-sm">
              <button
                onClick={() => setCashBalance(0)}
                className="text-sm underline text-[#7b3a21]"
              >
                Zerar caixa
              </button>
            </div>
          </section>

          {/* Right column - Messages */}
          <section className="md:col-span-1 p-4 rounded-lg bg-[#fffdf9] border border-[#ecdacd]">
            <h2 className="text-lg font-semibold mb-2 text-[#5b3318]">Mural de Mensagens</h2>

            <form onSubmit={postMessage} className="space-y-2 mb-4">
              <input
                className="w-full p-2 rounded-md border border-[#e6d6c2]"
                placeholder="Seu nome (opcional)"
                value={messageAuthor}
                onChange={(e) => setMessageAuthor(e.target.value)}
              />
              <textarea
                rows={3}
                className="w-full p-2 rounded-md border border-[#e6d6c2]"
                placeholder="Escreva uma mensagem para os demais sócios"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
              />
              <div className="flex gap-2">
                <button className="px-3 rounded-md bg-[#ff7a00] text-white" type="submit">
                  Postar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMessageInput("");
                    setMessageAuthor("");
                  }}
                  className="px-3 rounded-md border border-[#e6d6c2]"
                >
                  Limpar
                </button>
              </div>
            </form>

            <div className="space-y-3 max-h-64 overflow-auto">
              {messages.length === 0 && (
                <div className="text-sm text-[#927a6a]">Nenhuma mensagem ainda. Seja o primeiro a postar!</div>
              )}

              {messages.map((msg) => (
                <article key={msg.id} className="p-3 rounded-md bg-[#fff8f2] border border-[#f1d9c8]">
                  <div className="flex items-center justify-between mb-1">
                    <strong className="text-sm text-[#5b3318]">{msg.author}</strong>
                    <time className="text-xs text-[#8a6b59]">{new Date(msg.date).toLocaleString()}</time>
                  </div>
                  <p className="text-sm text-[#5a3f2f]">{msg.text}</p>
                </article>
              ))}
            </div>

            <div className="mt-4 text-right">
              <button
                onClick={clearAllData}
                className="text-sm text-[#7b3a21] hover:underline"
              >
                Apagar todos os dados locais
              </button>
            </div>
          </section>
                  {/* Events section */}
          <section className="md:col-span-3 p-4 rounded-lg bg-[#fffdf7] border border-[#ecdacd]">
            <h2 className="text-lg font-semibold mb-2 text-[#5b3318]">Eventos</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const t = eventInput.trim();
                if (!t) return;
                setEvents((ev) => [...ev, { id: Date.now(), title: t }]);
                setEventInput("");
              }}
              className="flex gap-2 mb-4"
            >
              <input
                className="flex-1 p-2 rounded-md border border-[#e6d6c2]"
                placeholder="Nome do evento"
                value={eventInput}
                onChange={(e) => setEventInput(e.target.value)}
              />
              <button className="px-3 rounded-md bg-[#ff7a00] text-white" type="submit">
                Adicionar
              </button>
            </form>
            <ul className="space-y-2">
              {events.length === 0 && (
                <li className="text-sm text-[#927a6a]">Nenhum evento cadastrado.</li>
              )}
              {events.map((ev) => (
                <li key={ev.id} className="p-2 bg-[#fff7f1] border border-[#f0d7c7] rounded-md flex justify-between">
                  <span>{ev.title}</span>
                  <button
                    onClick={() => setEvents((ls) => ls.filter((x) => x.id !== ev.id))}
                    className="text-sm text-[#7b3a21] hover:underline"
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>
          </section>
                  {/* Voting members section */}
          <section className="md:col-span-3 p-4 rounded-lg bg-[#fffdf7] border border-[#ecdacd] mt-6">
            <h2 className="text-lg font-semibold mb-2 text-[#5b3318]">Votação de Membros</h2>
            <p className="text-sm mb-4 text-[#7b5e4a]">Escolha um membro para votar. Cada voto é registrado localmente.</p>
            {members.length === 0 ? (
              <p className="text-sm text-[#927a6a]">Nenhum membro cadastrado.</p>
            ) : (
              <ul className="space-y-2">
                {members.map((m) => (
                  <li key={m.id} className="p-2 bg-[#fff7f1] border border-[#f0d7c7] rounded-md flex justify-between items-center">
                    <span>{m.name}</span>
                    <button
                      onClick={() => {
                        setMembers((prev) =>
                          prev.map((x) =>
                            x.id === m.id ? { ...x, votes: (x.votes || 0) + 1 } : x
                          )
                        );
                      }}
                      className="px-3 py-1 rounded-md bg-[#ff7a00] text-white text-sm"
                    >
                      Votar
                    </button>
                    <span className="text-sm text-[#5b3318] ml-4">Votos: {m.votes || 0}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>

        {/* Footer */}
        <footer className="p-4 bg-[#f3ede8] text-center text-sm text-[#6b4d3b]">
          <div>Design: paleta marrom • branco • laranja — simples, funcional e prático.</div>
          <div>Dados salvos localmente no navegador (localStorage).</div>
        </footer>
      </div>
    </div>
  );
}

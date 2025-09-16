import React, { useEffect, useRef, useState } from "react";
import ChatMessage from "../components/ChatMessage";
import { fetchMoviePosterPath } from "../lib/tmdb";
import type { MovieRecommendation } from "../components/MovieCard";
import MovieCard from "../components/MovieCard";
import BouncingDotsLoader from "../components/BouncingDotsLoader";
import { Film, Popcorn } from "lucide-react";
import NavBar from "../components/NavBar";
import CinemaParticles from "../components/CinemaParticles";
import { MoveRight } from "lucide-react";

type Message = { sender: "user" | "ai"; content: string };

const SYSTEM_PROMPT = `Você é o CineMood, um assistente especializado em recomendar filmes, montar noites temáticas e sugerir combos (ex.: 2 filmes + petiscos). Responda sempre em português brasileiro (pt-BR), de forma calorosa e criativa.

IMPORTANTE: Quando você fornecer recomendações de filmes, deve incluir obrigatoriamente no final da sua resposta um bloco JSON delimitado por três crases \`\`\`json ... \`\`\` com o formato EXATO abaixo:

\`\`\`json
{
  "recommendations": [
    {
      "title": "A Origem",
      "year": 2010,
      "genres": ["Ação","Ficção Científica"],
      "poster": "https://link-para-poster.jpg",
      "runtime": "2h 28m",
      "rating": "8.8",
      "synopsis": "Dom Cobb é um ladrão...",
      "streaming": ["Netflix","Prime Video"]
    }
  ]
}
\`\`\`

REGRAS:
1. Se não puder fornecer pôster, deixe o campo "poster" como string vazia
2. Escreva um texto introdutório com os filmes que serão exibidos de forma criativa em português antes do JSON
3. Mantenha o JSON válido e bem formatado
4. Sempre que o usuário pedir sugestões, siga este formato`;

const FAVORITES_KEY = "cinemood_favorites_v1";

const extractJSONFromText = (text: string): any | null => {
  const codeBlockMatch = text.match(/```json\s*([\s\S]*?)\s*```/i);
  let candidate = codeBlockMatch ? codeBlockMatch[1] : null;
  if (!candidate) {
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      candidate = text.substring(firstBrace, lastBrace + 1);
    }
  }
  if (!candidate) return null;
  try {
    let clean = candidate.replace(/\/\/.*$/gm, "");
    clean = clean.replace(/,\s*([}\]])/g, "$1");
    return JSON.parse(clean);
  } catch {
    try {
      const fixed = candidate.replace(/'/g, '"').replace(/,\s*([}\]])/g, "$1");
      return JSON.parse(fixed);
    } catch {
      return null;
    }
  }
};

const extractTextFromResponse = (text: string) =>
  text.replace(/```json\s*[\s\S]*?\s*```/i, "").trim();

const extractTextFromApiResponse = (data: any): string => {
  try {
    const ch = data.choices?.[0];
    if (ch) {
      const msg = ch.message ?? ch;
      if (typeof msg === "string") return msg;
      if (typeof msg?.content === "string") return msg.content;
      if (Array.isArray(msg?.content))
        return msg.content.map((c: any) => c?.text ?? "").join("\n");
      if (typeof ch.text === "string") return ch.text;
    }
  } catch (err) {
    console.error(err);
  }
  if (typeof data === "string") return data;
  try {
    return JSON.stringify(data);
  } catch {
    return "";
  }
};

const Index: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<MovieRecommendation[]>(
    []
  );
  const [favorites, setFavorites] = useState<
    Record<string, MovieRecommendation>
  >({});
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([
      {
        sender: "ai",
        content: `🎬 Olá! Eu sou o CineMood — seu curador de noites de cinema. Quer um tema (terror, comédia, romance), uma maratona (2-3 filmes) ou só uma sugestão rápida?`,
      },
    ]);
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight + 200;
  }, [messages, recommendations, loading]);

  const saveFavorites = (next: Record<string, MovieRecommendation>) => {
    setFavorites(next);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleFavorite = (title: string) => {
    const key = title.toLowerCase();
    const next = { ...favorites };
    if (next[key]) delete next[key];
    else {
      const movie = recommendations.find((m) => m.title.toLowerCase() === key);
      if (movie) next[key] = movie;
    }
    saveFavorites(next);
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { sender: "user", content: input } as Message;
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": window.location.origin,
          "X-Title": "CineMood",
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-chat-v3.1:free",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...newMessages.map((m) => ({
              role: m.sender === "user" ? "user" : "assistant",
              content: m.content,
            })),
          ],
          temperature: 0.8,
          max_tokens: 1500,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const aiContent =
        extractTextFromApiResponse(data) || "Desculpe, não consegui responder.";
      const parsed = extractJSONFromText(aiContent);

      if (parsed?.recommendations && Array.isArray(parsed.recommendations)) {
        const recs = await Promise.all(
          parsed.recommendations.map(async (r: any) => {
            let poster_path = r.poster_path ?? null;
            const poster = r.poster ?? "";

            if (!poster && !poster_path && r.title) {
              const path = await fetchMoviePosterPath(r.title);
              poster_path = path ?? poster_path;
            }

            return {
              title: r.title ?? "Título desconhecido",
              year: r.year ?? r.release_date ?? "—",
              genres: Array.isArray(r.genres) ? r.genres : [],
              poster,
              poster_path,
              runtime: r.runtime ?? "—",
              rating: r.rating ?? r.vote_average ?? "—",
              synopsis: r.synopsis ?? r.overview ?? "Sinopse não disponível",
              streaming: Array.isArray(r.streaming) ? r.streaming : [],
            } as MovieRecommendation;
          })
        );

        setRecommendations(recs);
        const textOnly = extractTextFromResponse(aiContent);
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            content: textOnly || "Aqui estão minhas recomendações!",
          },
        ]);
      } else {
        setRecommendations([]);
        setMessages((prev) => [...prev, { sender: "ai", content: aiContent }]);
      }
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", content: "Ops! Erro ao conectar com a IA." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter" && !loading) handleSend();
  };

  return (
    <div className="flex">
      <CinemaParticles />;
      <NavBar />
      <div className="min-h-screen flex-1 bg-gradient-to-b bg-[#212121] text-white px-8 py-10 flex flex-col">
        <header className="max-w-5xl mx-auto w-full z-50">
          <div className="flex flex-col space-y-3 items-center justify-center py-4 text-center">
            <p className="text-2xl">Bem-vindo ao CineMood</p>
            <h1 className="text-4xl font-extrabold max-w-lg">
              Escolha seu sentimento, nós escolhemos o filme.
            </h1>
          </div>
        </header>

        <main className="max-w-5xl mx-auto w-full flex-1 flex flex-col mt-4 z-50">
          <section
            ref={containerRef}
            className="flex-1 overflow-auto rounded-2xl p-4 bg-gradient-to-b from-gray-800/50 to-transparent mb-4"
            style={{ backdropFilter: "blur(6px)", maxHeight: "400px" }}
          >
            <div className="space-y-2">
              {messages.map((m, i) => (
                <ChatMessage key={i} sender={m.sender} content={m.content} />
              ))}
              {loading && (
                <div className="bg-transparent px-4 rounded-full text-gray-400 flex items-center space-x-2">
                  <BouncingDotsLoader />
                  <p>Pensando</p>
                </div>
              )}
            </div>
          </section>

          <div className="flex items-center gap-3 mb-18">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ex.: Me sugira 3 filmes de comédia"
              className="flex-1 px-4 py-3 rounded-full bg-[#fff6e2] placeholder-gray-600 outline-none border border-gray-700 text-[#7d7368]"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              className="px-5 py-3 rounded-full bg-[#fff6e2] text-[#7a6754] font-semibold"
            >
              {loading ? "Enviando..." : "Enviar"}
            </button>
            {/* <div className="bg-[#fff6e2] bottom-1/6 left-1/2 -translate-x-1/2 absolute w-2/4 h-13 pl-7 poppins items-center rounded-4xl flex">
                <input
                  className="h-full w-full outline-none"
                  type="text"
                  placeholder="Fale alguma coisa..."
                />
                <button className="bg-[#e2d6b7] px-8 ml-auto cursor-pointer mr-1.5 rounded-4xl">
                  <MoveRight className="text-[#7a6754] h-10 w-10" />
                </button>
              </div> */}
          </div>

          {recommendations.length > 0 && (
            <section className="mb-18">
              <div className="flex items-center space-x-3 mb-6">
                <Film className="w-8 h-8 text-[#fff6e2]" />
                <h2 className="text-3xl font-extrabold">
                  Recomendações ({recommendations.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendations.map((r) => (
                  <MovieCard
                    key={`${r.title}-${r.year}`}
                    movie={r}
                    onToggleFavorite={toggleFavorite}
                    isFavorite={!!favorites[r.title.toLowerCase()]}
                  />
                ))}
              </div>
            </section>
          )}

          {Object.keys(favorites).length > 0 && (
            <section className="mb-6">
              <div className="flex items-center space-x-3">
                <Popcorn className="w-8 h-8 text-[#fff6e2]" />
                <h2 className="text-3xl font-extrabold">Seus Favoritos</h2>
              </div>
              <h2 className="text-xl font-semibold mb-4 flex items-center"></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {Object.values(favorites).map((f) => (
                  <div
                    key={f.title}
                    className="bg-gray-900 rounded-lg p-3 border border-gray-700"
                  >
                    <div className="font-semibold text-sm mb-1">{f.title}</div>
                    <div className="text-gray-400 text-xs">
                      {f.year} • {f.genres?.join(", ")}
                    </div>
                    <button
                      onClick={() => toggleFavorite(f.title)}
                      className="mt-2 p-2 bg-red-600 text-md rounded w-full"
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        <footer className="max-w-5xl mx-auto w-full mt-6 text-center text-xs text-gray-500">
          Feito com ❤️ — CineMood
        </footer>
      </div>
    </div>
  );
};

export default Index;

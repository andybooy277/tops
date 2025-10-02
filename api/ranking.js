export default async function handler(req, res) {
  const canal = req.query.canal || "c13ement";

  try {
    // 1. Subs de tu canal (desde TwitchTracker)
    const resp = await fetch(`https://twitchtracker.com/api/channels/summary/${canal}`);
    const data = await resp.json();
    const subs = data.subscribers || 0;

    // 2. Top hispano simulado (estos valores podés actualizarlos a mano cada tanto)
    const topHispano = [
      { canal: "auronplay", subs: 50000 },
      { canal: "ibai", subs: 48000 },
      { canal: "elrubius", subs: 45000 },
      { canal: "xokas", subs: 42000 },
      { canal: "illojuan", subs: 40000 },
      { canal: "karchez", subs: 38000 },
      { canal: "elspreen", subs: 36000 },
      { canal: "werlyb", subs: 34000 },
      { canal: "elorri", subs: 33000 },
      { canal: "otros", subs: 32000 } // corte top10
    ];

    // 3. Calculamos posición
    const todos = [...topHispano, { canal, subs }].sort((a, b) => b.subs - a.subs);
    const posicion = todos.findIndex(c => c.canal === canal) + 1;

    // 4. Subs que faltan para top10
    const subsTop10 = topHispano[topHispano.length - 1].subs;
    const faltan = subsTop10 > subs ? subsTop10 - subs : 0;

    res.status(200).json({
      canal,
      subs,
      posicion,
      faltan
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo calcular ranking" });
  }
}
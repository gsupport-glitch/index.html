export async function onRequestPost({ request, env }) {
  try {
    const data = await request.json();

    const fictionalEmail = String(data.fictional_email || "").trim();
    const gameGuess = String(data.game_guess || "").trim();

    if (!fictionalEmail || !gameGuess) {
      return Response.json(
        { success: false, error: "Please fill in both fields." },
        { status: 400 }
      );
    }

    if (fictionalEmail.length > 120 || gameGuess.length > 500) {
      return Response.json(
        { success: false, error: "One or more fields are too long." },
        { status: 400 }
      );
    }

    await env.DB.prepare(
      `INSERT INTO game_submissions (fictional_email, game_guess)
       VALUES (?, ?)`
    )
      .bind(fictionalEmail, gameGuess)
      .run();

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { success: false, error: "Could not save submission." },
      { status: 500 }
    );
  }
}

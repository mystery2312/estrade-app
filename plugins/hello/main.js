const fr = estrade.info.lang === 'fr';

estrade.action('count', { en: 'Count my games', fr: 'Compter mes jeux' }, async () => {
  const { who } = await estrade.settings();
  const games = await estrade.games.list();
  const times = ((await estrade.storage.get('times')) || 0) + 1;
  await estrade.storage.set('times', times);
  console.log(`count #${times}: ${games.length}`);
  // The returned text is shown to the user
  return (who ? who + ', ' : '') + (fr ? `tu as ${games.length} jeux` : `you have ${games.length} games`);
});

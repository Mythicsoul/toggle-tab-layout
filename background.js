browser.commands.onCommand.addListener(async (command) => {
  if (command === "ttl") {
    try {

      const result = await browser.browserSettings.verticalTabs.get({});
      const current_state = result.value;

      if (current_state === true) {
        await browser.browserSettings.verticalTabs.set({ value: false })
        // cant fully hide builtin sidebar...
      } else {
        await browser.browserSettings.verticalTabs.set({ value: true })
      }

    } catch (error) {
      console.error('Error: ', error);
    }
  }
});

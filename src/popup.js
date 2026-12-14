//
// Copyright 2018 Oriol Brufau
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//    http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//

(async () => {
  const [
    {length: thisWindow},
    {length: allWindows},
    {length: numWindows},
    theme,
  ] = await Promise.all([
    browser.tabs.query({currentWindow: true}),
    browser.tabs.query({}),
    browser.windows.getAll(),
    browser.theme.getCurrent(),
  ]);
  document.getElementById("this-window").textContent = thisWindow;
  document.getElementById("all-windows").textContent = allWindows;
  document.getElementById("num-windows").textContent = numWindows;

  const colors = (theme && theme.colors) || {};
  if (colors.popup) {
    const cssColor = (c) => (
      Array.isArray(c)
        ? `${c.length === 4 ? "rgba" : "rgb"}(${c})`
        : c
    );
    const bg = cssColor(colors.popup);
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    if (a >= 128) {
      const dark = (((r * 299) + (g * 587) + (b * 114)) / 1000) < 128;
      let fg = dark ? "#ffffff" : "#000000";
      if (colors.popup_text) {
        fg = cssColor(colors.popup_text);
      }
      document.documentElement.style.backgroundColor = bg;
      document.documentElement.style.color = fg;
    }
  }
})();

import {
  runPreloader,
  playScene0,
  playScene1,
  playScene2,
  playScene3,
  playScene4,
  playScene5,
  playScene6,
  playScene7,
  playScene8,
  playScene9,
  playScene10,
  playLidaScene0,
  playLidaScene1,
  playLidaScene2,
  playLidaScene3,
  playLidaScene4,
  playLidaScene5,
  playLidaScene6,
  playLidaScene7,
  playLidaScene8,
  playLidaScene9,
  playLidaScene10,
  playNadezhdaScene0,
  playNadezhdaScene1,
  playNadezhdaScene2,
  playNadezhdaScene3,
  playNadezhdaScene4,
  playNadezhdaScene5,
  playNadezhdaScene6,
  playNadezhdaScene7,
  playNadezhdaScene8,
  playNadezhdaScene9,
  playNadezhdaScene10,
  playNadezhdaScene11,
  playNadezhdaScene12,
  playMaratScene0,
  playMaratScene1,
  playMaratScene2,
  playMaratScene3,
  playMaratScene4,
  playMaratScene5,
  playMaratScene6,
  // --- ДОБАВЛЕНЫ ИМПОРТЫ ДЛЯ ТИХОНА ---
  playTihonScene0,
  playTihonScene1,
  playTihonScene2,
  playTihonScene3,
  playTihonScene4,
  playTihonScene5,
  playTihonScene6,
  playTihonScene7,
} from "./app.js";

import { initMenu, backToMenu } from "./menu.js";

/* ============================================================
   ЗАПУСК ИСТОРИИ «ЗИНА»
   ============================================================ */
function startZinaStory() {
  runPreloader(() => {
    playScene0(() => {
      playScene1(() => {
        playScene2(() => {
          playScene3(() => {
            playScene4(() => {
              playScene5(() => {
                playScene6(() => {
                  playScene7(() => {
                    playScene8(() => {
                      playScene9(() => {
                        playScene10(() => {});
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
}

/* ============================================================
   ЗАПУСК ИСТОРИИ «ЛИДА»
   ============================================================ */
function startLidaStory() {
  playLidaScene0(() => {
    playLidaScene1(() => {
      playLidaScene2(() => {
        playLidaScene3(() => {
          playLidaScene4(() => {
            playLidaScene5(() => {
              playLidaScene6(() => {
                playLidaScene7(() => {
                  playLidaScene8(() => {
                    playLidaScene9(() => {
                      playLidaScene10(() => {
                        backToMenu();
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
}

/* ============================================================
   ЗАПУСК ИСТОРИИ «НАДЕЖДА»
   ============================================================ */
function startNadezhdaStory() {
  playNadezhdaScene0(() => {
    playNadezhdaScene1(() => {
      playNadezhdaScene2(() => {
        playNadezhdaScene3(() => {
          playNadezhdaScene4(() => {
            playNadezhdaScene5(() => {
              playNadezhdaScene6(() => {
                playNadezhdaScene7(() => {
                  playNadezhdaScene8(() => {
                    playNadezhdaScene9(() => {
                      playNadezhdaScene10(() => {
                        playNadezhdaScene11(() => {
                          playNadezhdaScene12(() => {
                            backToMenu(); // Финал! Возврат в меню
                          });
                        });
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
}

/* ============================================================
   ЗАПУСК ИСТОРИИ «МАРАТ»
   ============================================================ */
function startMaratStory() {
  playMaratScene0(() => {
    playMaratScene1(() => {
      playMaratScene2(() => {
        playMaratScene3(() => {
          playMaratScene4(() => {
            playMaratScene5(() => {
              playMaratScene6(() => {
                backToMenu();
              });
            });
          });
        });
      });
    });
  });
}

/* ============================================================
   ЗАПУСК ИСТОРИИ «ТИХОН» (ИСПРАВЛЕНА ЦЕПОЧКА)
   ============================================================ */
function startTihonStory() {
  // Если хотите, чтобы перед началом показывалось имя "ТИХОН" (как у Зины),
  // раскомментируйте код ниже и настройте его под себя:
  /*
  const storyStart = document.getElementById("storyStart");
  storyStart.innerHTML = '<div class="story-start__word">ТИХОН</div><div class="story-start__word">БАРАН</div>';
  storyStart.style.display = "flex";
  storyStart.classList.add("is-active");
  
  setTimeout(() => {
    storyStart.classList.add("is-gone");
    setTimeout(() => {
      storyStart.style.display = "none";
      // Запускаем сцены
      runTihonScenes();
    }, 1000);
  }, 2000);
  */

  // Запуск сцен напрямую
  playTihonScene0(() => {
    playTihonScene1(() => {
      playTihonScene2(() => {
        playTihonScene3(() => {
          playTihonScene4(() => {
            playTihonScene5(() => {
              playTihonScene6(() => {
                playTihonScene7(() => {
                  backToMenu(); // Возврат в меню после финала (Дневник)
                });
              });
            });
          });
        });
      });
    });
  });
}

/* ============================================================
   ИНИЦИАЛИЗАЦИЯ МЕНЮ
   ============================================================ */
initMenu((story) => {
  if (story === "zina") startZinaStory();
  if (story === "lida") startLidaStory();
  if (story === "nadezhda") startNadezhdaStory();
  if (story === "marat") startMaratStory();
  if (story === "tihon") startTihonStory(); // <--- ДОБАВЛЕНО!
});

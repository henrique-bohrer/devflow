export const translations = {
  pt: {
    // Header & Stats
    stats_today_title: 'Ciclos e tempo focado hoje',
    settings_title: 'Configurações',
    close: 'Fechar',
    toggle_language: 'Alternar idioma',
    aria_timer_section: 'Timer Pomodoro',
    aria_mode_tabs: 'Modos do timer',
    aria_cycle_progress: 'Progresso dos ciclos',
    aria_radio_player: 'Player de rádio ambiente',
    aria_choose_station: 'Escolher estação de rádio',
    aria_radio_volume: 'Volume da rádio',

    // Modes
    mode_focus: 'Foco',
    mode_short_break: 'Pausa Curta',
    mode_long_break: 'Descanso Longo',
    status_focus: 'Modo Foco',
    status_short_break: 'Pausa Curta',
    status_long_break: 'Descanso Longo',

    // Timer Controls & Shortcuts
    start: 'Iniciar',
    pause: 'Pausar',
    resume: 'Retomar',
    reset_tooltip: 'Resetar (R)',
    skip_tooltip: 'Pular etapa',
    shortcut_start_pause: 'iniciar / pausar',
    shortcut_reset: 'resetar',

    // Tasks
    tasks_title: 'Tarefas',
    task_placeholder: 'No que você vai focar agora?',
    add_task: 'Adicionar tarefa',
    clear_completed: 'Limpar concluídas',
    tasks_empty: 'Adicione tarefas e clique em uma para colocá-la em foco.',
    focusing_on: 'Focando em:',
    in_focus_badge: 'Em foco',
    set_focus_task: 'Colocar em foco',
    unset_focus_task: 'Remover do foco',
    complete_task: 'Concluir tarefa',
    delete_task: 'Excluir tarefa',
    toast_task_done: 'Tarefa concluída!',

    // Radio Player
    radio_ready: 'Rádio ambiente',
    radio_loading: 'Conectando...',
    radio_playing: 'Ao vivo',
    radio_paused: 'Pausado',
    radio_error: 'Estação indisponível',
    radio_prev: 'Estação anterior',
    radio_next: 'Próxima estação',
    radio_play_pause: 'Tocar / Pausar rádio',
    radio_mute: 'Silenciar',
    radio_unmute: 'Ativar som',

    // Settings Modal
    quick_presets: 'Presets rápidos',
    preset_default_name: 'Padrão',
    preset_intense_name: 'Intenso',
    preset_long_name: 'Profundo',
    custom_durations: 'Duração (minutos)',
    cycles_until_long: 'Ciclos / descanso',
    preferences: 'Preferências',
    pref_auto_start: 'Iniciar próxima etapa automaticamente',
    pref_sounds: 'Sons de notificação e pré-aviso (10s)',
    pref_duck_volume: 'Suavizar volume da rádio nas pausas',
    restore_defaults: 'Restaurar padrão',
    save: 'Salvar',
    toast_settings_saved: 'Configurações salvas',
    toast_settings_reset: 'Padrões restaurados',

    // Notifications
    notif_focus_done_title: 'Ciclo de foco concluído!',
    notif_focus_done_body: 'Ótimo trabalho. Hora de fazer uma pausa.',
    notif_break_done_title: 'Pausa encerrada!',
    notif_break_done_body: 'Pronto para o próximo bloco de foco?',
  },
  en: {
    // Header & Stats
    stats_today_title: 'Cycles and focus time today',
    settings_title: 'Settings',
    close: 'Close',
    toggle_language: 'Switch language',
    aria_timer_section: 'Pomodoro Timer',
    aria_mode_tabs: 'Timer modes',
    aria_cycle_progress: 'Cycle progress',
    aria_radio_player: 'Ambient radio player',
    aria_choose_station: 'Choose radio station',
    aria_radio_volume: 'Radio volume',

    // Modes
    mode_focus: 'Focus',
    mode_short_break: 'Short Break',
    mode_long_break: 'Long Break',
    status_focus: 'Focus Mode',
    status_short_break: 'Short Break',
    status_long_break: 'Long Break',

    // Timer Controls & Shortcuts
    start: 'Start',
    pause: 'Pause',
    resume: 'Resume',
    reset_tooltip: 'Reset (R)',
    skip_tooltip: 'Skip stage',
    shortcut_start_pause: 'start / pause',
    shortcut_reset: 'reset',

    // Tasks
    tasks_title: 'Tasks',
    task_placeholder: 'What are you focusing on?',
    add_task: 'Add task',
    clear_completed: 'Clear completed',
    tasks_empty: 'Add tasks and click one to set it as your current focus.',
    focusing_on: 'Focusing on:',
    in_focus_badge: 'Focusing',
    set_focus_task: 'Set as focus task',
    unset_focus_task: 'Remove from focus',
    complete_task: 'Complete task',
    delete_task: 'Delete task',
    toast_task_done: 'Task completed!',

    // Radio Player
    radio_ready: 'Ambient radio',
    radio_loading: 'Connecting...',
    radio_playing: 'Live',
    radio_paused: 'Paused',
    radio_error: 'Station unavailable',
    radio_prev: 'Previous station',
    radio_next: 'Next station',
    radio_play_pause: 'Play / Pause radio',
    radio_mute: 'Mute',
    radio_unmute: 'Unmute',

    // Settings Modal
    quick_presets: 'Quick presets',
    preset_default_name: 'Standard',
    preset_intense_name: 'Intense',
    preset_long_name: 'Deep',
    custom_durations: 'Duration (minutes)',
    cycles_until_long: 'Cycles / long break',
    preferences: 'Preferences',
    pref_auto_start: 'Auto-start next stage',
    pref_sounds: 'Alert sounds & 10s warning',
    pref_duck_volume: 'Lower radio volume during breaks',
    restore_defaults: 'Restore defaults',
    save: 'Save',
    toast_settings_saved: 'Settings saved',
    toast_settings_reset: 'Defaults restored',

    // Notifications
    notif_focus_done_title: 'Focus session complete!',
    notif_focus_done_body: 'Great work. Time to take a break.',
    notif_break_done_title: 'Break finished!',
    notif_break_done_body: 'Ready for the next focus session?',
  },
};

export function t(lang, key) {
  return translations[lang]?.[key] ?? translations.pt[key] ?? key;
}

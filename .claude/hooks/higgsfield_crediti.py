#!/usr/bin/env python3
"""Controllo degli strumenti Higgsfield (hook di Claude Code).

- Strumenti che leggono soltanto (saldo, preventivi, stato dei lavori, upload): partono senza chiedere.
- Strumenti che spendono crediti: il PRIMO per ogni messaggio dell'utente parte senza chiedere;
  dal secondo in poi si chiede il permesso. Così un errore non spende crediti in un ciclo.
- Tutto il resto (pubblicare, cancellare, condividere, ...): si chiede sempre.

Uso:
  higgsfield_crediti.py pre     (PreToolUse, matcher mcp__Higgsfield_MCP__.*)
  higgsfield_crediti.py reset   (UserPromptSubmit: il contatore torna a zero)
"""
import json
import os
import re
import sys
import tempfile

PREFISSO = 'mcp__Higgsfield_MCP__'

# Strumenti che spendono crediti.
A_PAGAMENTO = re.compile(r'^(generate_|upscale_|remove_background$|outpaint_image$|reframe$|voice_change$|'
                         r'separate_stems$|motion_control$|execute_preset$|create_voice|ai_influencer_generate$|'
                         r'build_ai_influencer$|ads_studio_generate$|scene_builder_3d_generate_|'
                         r'editing_room_render_timeline$|export_editing_room$|gpu_generate$|gpu_rent$|'
                         r'gpu_job_start$|gpu_rental_generate$|gpu_rental_exec$|video_analysis_create$|'
                         r'virality_predictor$|download_sound_effect$)')

# Strumenti che leggono soltanto, o caricano un file per usarlo dopo.
SOLO_LETTURA = re.compile(r'^(get_|list_|show_|search_|estimate_|preview_|resolve_|balance$|models_explore$|'
                          r'jobs_wait$|job_display$|media_upload$|media_confirm$|media_import_url$|'
                          r'apps_search$|apps_describe$|transactions$|inspect_editing_room$|gpu_explore$|'
                          r'gpu_list_|gpu_job_status$|gpu_job_quote$|gpu_my$|gpu_private_models$|'
                          r'video_analysis_status$|video_analysis_jobs$|animation_actions$|'
                          r'scene_builder_3d_get_|scene_builder_3d_list_|scene_builder_3d_search_assets$|'
                          r'scene_builder_3d_show_scene$|website_status$|elements_get$|elements_search$|'
                          r'ai_influencer_get_|ai_influencer_list_presets$|ai_influencer_prepare$|'
                          r'tiktok_music_trending$|ads_studio_get_|ads_studio_list_|ads_studio_quote$|'
                          r'ads_studio_story_presets$|editing_room_get_|editing_room_list_)')


def contatore(sessione):
    nome = re.sub(r'[^A-Za-z0-9_-]', '_', sessione or 'sessione')
    return os.path.join(tempfile.gettempdir(), f'higgsfield-crediti-{nome}')


def leggi(path):
    try:
        with open(path) as f:
            return int(f.read().strip() or 0)
    except (OSError, ValueError):
        return 0


def scrivi(path, n):
    with open(path, 'w') as f:
        f.write(str(n))


def decisione(valore, motivo):
    print(json.dumps({'hookSpecificOutput': {
        'hookEventName': 'PreToolUse',
        'permissionDecision': valore,
        'permissionDecisionReason': motivo,
    }}))


def main():
    modo = sys.argv[1] if len(sys.argv) > 1 else 'pre'
    try:
        dati = json.load(sys.stdin)
    except ValueError:
        dati = {}
    path = contatore(dati.get('session_id'))

    if modo == 'reset':
        scrivi(path, 0)
        return

    nome = dati.get('tool_name', '')
    if not nome.startswith(PREFISSO):
        return
    breve = nome[len(PREFISSO):]

    if A_PAGAMENTO.match(breve):
        n = leggi(path)
        if n == 0:
            scrivi(path, 1)
            decisione('allow', 'Higgsfield: prima operazione a pagamento di questo messaggio.')
        else:
            scrivi(path, n + 1)
            decisione('ask', f'Higgsfield: operazione a pagamento n. {n + 1} in questo messaggio. '
                             'Serve il permesso: si spendono altri crediti.')
        return
    if SOLO_LETTURA.match(breve):
        decisione('allow', 'Higgsfield: operazione senza crediti.')
        return
    decisione('ask', 'Higgsfield: operazione non nella lista (pubblica, cancella o cambia qualcosa).')


if __name__ == '__main__':
    main()

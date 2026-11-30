import * as i0 from '@angular/core';
import { input, output, Component, Injectable, inject, ElementRef, Renderer2, DestroyRef, effect, Directive, signal, computed, isSignal, viewChild, untracked, ViewEncapsulation, booleanAttribute, ChangeDetectionStrategy, model, forwardRef, LOCALE_ID, afterNextRender, ChangeDetectorRef, HostListener, contentChildren, Injector, viewChildren, afterRenderEffect, contentChild } from '@angular/core';
import * as i1 from 'lucide-angular';
import { LucideAngularModule, Check, Minus, DeleteIcon, ChevronsRightIcon, ChevronRightIcon, ChevronsLeftIcon, ChevronLeftIcon, Calendar1Icon, MonitorUp, ChevronDown, PlusIcon, Trash2Icon, ChevronDownIcon, XIcon, SunIcon, MoonIcon, MonitorIcon } from 'lucide-angular';
import { NgTemplateOutlet } from '@angular/common';
import { NG_VALUE_ACCESSOR, NG_VALIDATORS, FormsModule } from '@angular/forms';
import * as i1$1 from '@ngx-translate/core';
import { TranslateService, TranslatePipe, _, TranslateModule } from '@ngx-translate/core';
import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FocusKeyManager } from '@angular/cdk/a11y';
import { Combobox, ComboboxInput, ComboboxPopupContainer } from '@angular/aria/combobox';
import { Option, Listbox } from '@angular/aria/listbox';
import * as i2 from '@angular/cdk/overlay';
import { OverlayModule } from '@angular/cdk/overlay';

class ButtonToggle {
    options = input.required(...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    ariaLabel = input(...(ngDevMode ? [undefined, { debugName: "ariaLabel" }] : /* istanbul ignore next */ []));
    iconSize = input('sm', ...(ngDevMode ? [{ debugName: "iconSize" }] : /* istanbul ignore next */ []));
    valueChange = output();
    select(option) {
        if (option.value !== this.value()) {
            this.valueChange.emit(option.value);
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ButtonToggle, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: ButtonToggle, isStandalone: true, selector: "omm-button-toggle", inputs: { options: { classPropertyName: "options", publicName: "options", isSignal: true, isRequired: true, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: true, isRequired: false, transformFunction: null }, iconSize: { classPropertyName: "iconSize", publicName: "iconSize", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { valueChange: "valueChange" }, ngImport: i0, template: "<div class=\"button-toggle\" role=\"group\" [attr.aria-label]=\"ariaLabel()\">\r\n  @for (option of options(); track option.value) {\r\n    <button\r\n      type=\"button\"\r\n      [class.active]=\"value() === option.value\"\r\n      [attr.aria-pressed]=\"value() === option.value\"\r\n      [attr.aria-label]=\"option.ariaLabel ?? option.label\"\r\n      [title]=\"option.label\"\r\n      (click)=\"select(option)\"\r\n    >\r\n      @if (option.icon) {\r\n        <lucide-icon [img]=\"option.icon\" [attr.data-size]=\"iconSize()\" />\r\n      }\r\n      <span>{{ option.label }}</span>\r\n    </button>\r\n  }\r\n</div>\r\n", styles: [":host{display:inline-flex}.button-toggle{display:inline-flex}.button-toggle button{display:inline-flex;align-items:center;gap:var(--omm-spacing-s);padding:var(--omm-spacing-s) var(--omm-spacing);font-size:var(--omm-font-size-muted);color:var(--omm-text);background:none;border:1px solid var(--omm-input-outline);cursor:pointer}.button-toggle button:first-child{border-radius:var(--omm-corner-s) 0 0 var(--omm-corner-s)}.button-toggle button:last-child{border-radius:0 var(--omm-corner-s) var(--omm-corner-s) 0;border-left:none}.button-toggle button:not(:first-child):not(:last-child){border-left:none}.button-toggle button:hover{opacity:.85;background:var(--omm-active-background)}.button-toggle button.active{opacity:1;color:var(--omm-on-surface-inverted);background:var(--omm-surface-inverted)}\n"], dependencies: [{ kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ButtonToggle, decorators: [{
            type: Component,
            args: [{ selector: 'omm-button-toggle', imports: [LucideAngularModule], template: "<div class=\"button-toggle\" role=\"group\" [attr.aria-label]=\"ariaLabel()\">\r\n  @for (option of options(); track option.value) {\r\n    <button\r\n      type=\"button\"\r\n      [class.active]=\"value() === option.value\"\r\n      [attr.aria-pressed]=\"value() === option.value\"\r\n      [attr.aria-label]=\"option.ariaLabel ?? option.label\"\r\n      [title]=\"option.label\"\r\n      (click)=\"select(option)\"\r\n    >\r\n      @if (option.icon) {\r\n        <lucide-icon [img]=\"option.icon\" [attr.data-size]=\"iconSize()\" />\r\n      }\r\n      <span>{{ option.label }}</span>\r\n    </button>\r\n  }\r\n</div>\r\n", styles: [":host{display:inline-flex}.button-toggle{display:inline-flex}.button-toggle button{display:inline-flex;align-items:center;gap:var(--omm-spacing-s);padding:var(--omm-spacing-s) var(--omm-spacing);font-size:var(--omm-font-size-muted);color:var(--omm-text);background:none;border:1px solid var(--omm-input-outline);cursor:pointer}.button-toggle button:first-child{border-radius:var(--omm-corner-s) 0 0 var(--omm-corner-s)}.button-toggle button:last-child{border-radius:0 var(--omm-corner-s) var(--omm-corner-s) 0;border-left:none}.button-toggle button:not(:first-child):not(:last-child){border-left:none}.button-toggle button:hover{opacity:.85;background:var(--omm-active-background)}.button-toggle button.active{opacity:1;color:var(--omm-on-surface-inverted);background:var(--omm-surface-inverted)}\n"] }]
        }], propDecorators: { options: [{ type: i0.Input, args: [{ isSignal: true, alias: "options", required: true }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], ariaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaLabel", required: false }] }], iconSize: [{ type: i0.Input, args: [{ isSignal: true, alias: "iconSize", required: false }] }], valueChange: [{ type: i0.Output, args: ["valueChange"] }] } });

/** Hover time (ms) before a tooltip first shows. */
const SHOW_DELAY_MS = 250;
/** Grace time (ms) before a tooltip hides after the pointer left, so the next trigger can take it over. */
const HIDE_DELAY_MS = 120;
/** For this long (ms) after a tooltip hid, the next one shows without delay. */
const WARM_MS = 300;
/** Press duration (ms) that reveals the tooltip on touch devices. */
const LONG_PRESS_MS = 500;
/** Finger travel (px) past which a press is treated as a scroll/drag, not a long-press. */
const MOVE_TOLERANCE_PX = 10;
/**
 * Delay (ms) before the hidden <tool-tip> is torn out of the DOM. Must outlast the
 * fade-out in _tooltip.scss; a re-show within this window reuses the element.
 */
const REMOVE_DELAY_MS = 300;
/** Distance (px) between trigger and tooltip. */
const GAP_PX = 8;
/** Minimum distance (px) the tooltip keeps from the viewport edges. */
const EDGE_PX = 4;
/** How far (px) the text slides when the tooltip moves to another trigger. */
const SHIFT_PX = 12;
const TOOLTIP_ID = 'omm-tooltip';
/** Adds the tooltip to the trigger's `aria-describedby`, keeping ids already there. */
function addDescribedBy(el) {
    const ids = (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean);
    if (!ids.includes(TOOLTIP_ID))
        ids.push(TOOLTIP_ID);
    el.setAttribute('aria-describedby', ids.join(' '));
}
/** Takes only the tooltip back out of `aria-describedby`. */
function removeDescribedBy(el) {
    const ids = (el.getAttribute('aria-describedby') ?? '')
        .split(/\s+/)
        .filter((id) => id && id !== TOOLTIP_ID);
    if (ids.length)
        el.setAttribute('aria-describedby', ids.join(' '));
    else
        el.removeAttribute('aria-describedby');
}
/**
 * True when the browser supports the Popover API, which renders the tooltip in
 * the top layer (no overflow clipping). Checked per directive so tests can stub it.
 */
function supportsPopover() {
    return typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;
}
/**
 * Owns the one <tool-tip> element all `[ommTooltip]` triggers share. Because
 * there is only one, moving from trigger to trigger does not pop tooltips up
 * and down: the first hover waits a moment, after that the same tooltip slides
 * and resizes over to the next trigger on a spring, and its text slides in the
 * direction of travel (see _tooltip.scss).
 */
class TooltipController {
    #el = null;
    /** Off-screen twin of the tooltip used to measure a text before showing it. */
    #measure = null;
    #label = null;
    #active = null;
    #pending = null;
    #visible = false;
    #hiddenAt = -Infinity;
    /** Centre of the active trigger, to tell which way the next one is. */
    #center = { x: 0, y: 0 };
    #showTimer = null;
    #hideTimer = null;
    #removeTimer = null;
    #frame = 0;
    #unlistenViewport = null;
    /** The tooltip element while it exists. */
    get element() {
        return this.#el;
    }
    /** The trigger the tooltip currently shows for. */
    get activeTrigger() {
        return this.#visible ? (this.#active?.trigger ?? null) : null;
    }
    /**
     * Shows the tooltip for `client`: at once when `immediate`, when a tooltip is
     * on screen (it moves over) or hid only just now; otherwise after a short delay.
     */
    request(client, immediate = false) {
        this.#cancelHide();
        this.#cancelShow();
        const warm = this.#visible || performance.now() - this.#hiddenAt < WARM_MS;
        if (immediate || warm) {
            this.#show(client);
            return;
        }
        this.#pending = client;
        this.#showTimer = setTimeout(() => {
            this.#showTimer = null;
            this.#pending = null;
            this.#show(client);
        }, SHOW_DELAY_MS);
    }
    /** `client` no longer wants the tooltip. Hides after a grace period unless `immediate`. */
    release(client, immediate = false) {
        if (this.#pending === client)
            this.#cancelShow();
        if (this.#active !== client || !this.#visible)
            return;
        this.#cancelHide();
        if (immediate) {
            this.#hide();
            return;
        }
        this.#hideTimer = setTimeout(() => {
            this.#hideTimer = null;
            this.#hide();
        }, HIDE_DELAY_MS);
    }
    /** The text or position of `client` changed; update the tooltip if it is showing. */
    refresh(client) {
        if (this.#active === client && this.#visible)
            this.#show(client);
    }
    // --- internals ---------------------------------------------------------
    #show(client) {
        const trigger = client.trigger;
        if (!trigger.isConnected)
            return;
        const el = this.#ensureElement();
        this.#cancelRemove();
        const appearing = !this.#visible;
        if (appearing) {
            // Open first: the text is measured inside the tooltip, which needs to be
            // rendered for that. Nothing paints before the geometry is set below.
            el.classList.add('snap');
            try {
                el.showPopover();
            }
            catch {
                // Already open (fading out) or detached: nothing to do.
            }
        }
        const text = client.text();
        const { width, height } = this.#measureText(text);
        const rect = trigger.getBoundingClientRect();
        const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        if (appearing) {
            this.#setLabel(text, width, null);
        }
        else if (this.#active !== client) {
            // Slide the text the way the tooltip travels, along the dominant axis.
            const dx = center.x - this.#center.x;
            const dy = center.y - this.#center.y;
            const shift = Math.abs(dx) >= Math.abs(dy)
                ? { x: Math.sign(dx) * SHIFT_PX, y: 0 }
                : { x: 0, y: Math.sign(dy) * SHIFT_PX };
            this.#setLabel(text, width, shift);
        }
        else if (this.#label?.textContent !== text) {
            this.#setLabel(text, width, { x: 0, y: 0 });
        }
        if (this.#active !== client) {
            if (this.#active)
                removeDescribedBy(this.#active.trigger);
            addDescribedBy(trigger);
        }
        this.#active = client;
        this.#center = center;
        // Appearing: land on the target at once instead of sliding from where the
        // last tooltip faded out. Flushing styles with transitions off ('snap'),
        // then turning them back on, applies the geometry without animating it.
        this.#place(rect, width, height, client);
        if (appearing) {
            el.getBoundingClientRect();
            el.classList.remove('snap');
            this.#visible = true;
            this.#listenViewport();
        }
    }
    #hide() {
        this.#cancelShow();
        this.#cancelHide();
        if (!this.#visible)
            return;
        this.#visible = false;
        this.#hiddenAt = performance.now();
        this.#unlistenViewport?.();
        this.#unlistenViewport = null;
        try {
            this.#el?.hidePopover();
        }
        catch {
            // Not open: nothing to do.
        }
        if (this.#active)
            removeDescribedBy(this.#active.trigger);
        this.#active = null;
        // Remove the elements once the fade-out has finished, so an idle page holds
        // no tooltip nodes. A show before then cancels this.
        this.#removeTimer = setTimeout(() => {
            this.#removeTimer = null;
            this.#el?.remove();
            this.#el = this.#measure = this.#label = null;
        }, REMOVE_DELAY_MS);
    }
    #ensureElement() {
        if (this.#el)
            return this.#el;
        const el = document.createElement('tool-tip');
        el.id = TOOLTIP_ID;
        el.setAttribute('role', 'tooltip');
        el.setAttribute('popover', 'manual');
        // Top-layer popovers are positioned against the viewport, so living in <body>
        // escapes any clipping or transformed ancestor of the trigger.
        document.body.appendChild(el);
        // Lives inside the tooltip, so whatever styles reach the tooltip (including
        // app-wide `[popover]` rules) shape the measured text exactly like the shown one.
        const measure = document.createElement('span');
        measure.className = 'omm-tooltip-measure';
        measure.setAttribute('aria-hidden', 'true');
        el.appendChild(measure);
        this.#el = el;
        this.#measure = measure;
        return el;
    }
    /** Size of `text` laid out as tooltip content. The tooltip must be rendered (open). */
    #measureText(text) {
        const m = this.#measure;
        m.textContent = text;
        // offset* ignore the tooltip's entry `scale`. They round, so add a pixel of
        // slack: a box a hair too narrow would wrap the text onto another line.
        return { width: m.offsetWidth + 1, height: m.offsetHeight + 1 };
    }
    /**
     * Replaces the text. With a `shift` the old text slides out against it and the
     * new one in along it; without, the new text just replaces the old.
     */
    #setLabel(text, width, shift) {
        const el = this.#el;
        const old = this.#label;
        const label = document.createElement('span');
        label.className = 'omm-tooltip-label';
        label.textContent = text;
        label.style.width = `${width}px`;
        if (old && shift) {
            old.classList.add('leave');
            old.setAttribute('aria-hidden', 'true');
            old.style.setProperty('--omm-tooltip-shift-x', `${-shift.x}px`);
            old.style.setProperty('--omm-tooltip-shift-y', `${-shift.y}px`);
            const drop = () => old.remove();
            old.addEventListener('animationend', drop, { once: true });
            setTimeout(drop, REMOVE_DELAY_MS);
            label.classList.add('enter');
            label.style.setProperty('--omm-tooltip-shift-x', `${shift.x}px`);
            label.style.setProperty('--omm-tooltip-shift-y', `${shift.y}px`);
        }
        else {
            // Appearing: drop whatever is left over from the last fade-out.
            el.querySelectorAll('.omm-tooltip-label').forEach((l) => l.remove());
        }
        el.appendChild(label);
        this.#label = label;
    }
    /** Puts the tooltip next to `rect`, flipping to the other side when it does not fit. */
    #place(rect, width, height, client) {
        const el = this.#el;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        let side = resolveSide(client.position(), client.trigger);
        const fits = {
            top: rect.top - GAP_PX - height >= EDGE_PX,
            bottom: rect.bottom + GAP_PX + height <= vh - EDGE_PX,
            left: rect.left - GAP_PX - width >= EDGE_PX,
            right: rect.right + GAP_PX + width <= vw - EDGE_PX,
        };
        if (!fits[side] && fits[OPPOSITE[side]])
            side = OPPOSITE[side];
        let x;
        let y;
        if (side === 'top' || side === 'bottom') {
            x = rect.left + rect.width / 2 - width / 2;
            y = side === 'top' ? rect.top - GAP_PX - height : rect.bottom + GAP_PX;
        }
        else {
            x = side === 'left' ? rect.left - GAP_PX - width : rect.right + GAP_PX;
            y = rect.top + rect.height / 2 - height / 2;
        }
        x = clamp(x, EDGE_PX, vw - width - EDGE_PX);
        y = clamp(y, EDGE_PX, vh - height - EDGE_PX);
        el.dataset['side'] = side;
        el.style.width = `${width}px`;
        el.style.height = `${height}px`;
        el.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
    }
    /** Keeps the tooltip on its trigger while the page scrolls or resizes. */
    #listenViewport() {
        if (this.#unlistenViewport)
            return;
        const follow = () => {
            if (this.#frame)
                return;
            this.#frame = requestAnimationFrame(() => {
                this.#frame = 0;
                const client = this.#active;
                if (!client || !this.#visible || !this.#el)
                    return;
                if (!client.trigger.isConnected) {
                    this.#hide();
                    return;
                }
                const { width, height } = this.#measureText(client.text());
                this.#el.classList.add('snap');
                this.#place(client.trigger.getBoundingClientRect(), width, height, client);
                this.#el.getBoundingClientRect();
                this.#el.classList.remove('snap');
            });
        };
        window.addEventListener('scroll', follow, { capture: true, passive: true });
        window.addEventListener('resize', follow, { passive: true });
        this.#unlistenViewport = () => {
            window.removeEventListener('scroll', follow, { capture: true });
            window.removeEventListener('resize', follow);
            if (this.#frame)
                cancelAnimationFrame(this.#frame);
            this.#frame = 0;
        };
    }
    #cancelShow() {
        if (this.#showTimer)
            clearTimeout(this.#showTimer);
        this.#showTimer = null;
        this.#pending = null;
    }
    #cancelHide() {
        if (this.#hideTimer)
            clearTimeout(this.#hideTimer);
        this.#hideTimer = null;
    }
    #cancelRemove() {
        if (this.#removeTimer)
            clearTimeout(this.#removeTimer);
        this.#removeTimer = null;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: TooltipController, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: TooltipController, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: TooltipController, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });
const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
/** Maps a (possibly logical) position to a physical side, honouring the trigger's direction. */
function resolveSide(position, trigger) {
    switch (position) {
        case 'bottom':
        case 'block-end':
            return 'bottom';
        case 'left':
        case 'right':
            return position;
        case 'inline-start':
        case 'inline-end': {
            const rtl = getComputedStyle(trigger).direction === 'rtl';
            return (position === 'inline-start') !== rtl ? 'left' : 'right';
        }
        default:
            return 'top';
    }
}
function clamp(value, min, max) {
    return Math.max(min, Math.min(value, Math.max(min, max)));
}
function matchesFocusVisible(el) {
    try {
        return el.matches(':focus-visible');
    }
    catch {
        return true;
    }
}
/**
 * Shows a tooltip on hover, keyboard focus and touch long-press.
 *
 * All tooltips share one element in the browser top layer (never clipped).
 * The first one waits a moment; moving on to another trigger then carries the
 * same tooltip over on a spring instead of popping a new one up. Browsers
 * without the Popover API get the text as native `title` and `aria-label`.
 *
 * ```html
 * <button [ommTooltip]="'Settings'" tipPosition="bottom">…</button>
 * ```
 */
class Tooltip {
    #elRef = inject(ElementRef);
    #renderer = inject(Renderer2);
    #destroyRef = inject(DestroyRef);
    #controller = inject(TooltipController);
    ommTooltip = input.required(...(ngDevMode ? [{ debugName: "ommTooltip" }] : /* istanbul ignore next */ []));
    tipPosition = input(...(ngDevMode ? [undefined, { debugName: "tipPosition" }] : /* istanbul ignore next */ []));
    #client = {
        trigger: this.#elRef.nativeElement,
        text: () => this.ommTooltip(),
        position: () => this.tipPosition(),
    };
    // Touch / long-press state.
    #pressTimer = null;
    #pressStart = null;
    /** True while a touch interaction is in progress, to ignore synthesized mouse events. */
    #touchActive = false;
    /** Set when a long-press opened the tooltip, so the trailing `click` is suppressed. */
    #suppressClick = false;
    /** Teardown callbacks for the document-level light-dismiss listeners. */
    #dismiss = [];
    constructor() {
        const trigger = this.#elRef.nativeElement;
        // Fallback: no Popover API. A native `title` never shows on touch, so expose
        // the text via both `title` (pointer hover) and `aria-label` (assistive tech).
        if (!supportsPopover()) {
            // An aria-label the trigger already has names it better: keep it.
            const ownsLabel = !trigger.hasAttribute('aria-label');
            effect(() => {
                const text = this.ommTooltip();
                this.#renderer.setAttribute(trigger, 'title', text);
                if (ownsLabel)
                    this.#renderer.setAttribute(trigger, 'aria-label', text);
            });
            return;
        }
        effect(() => {
            this.ommTooltip();
            this.tipPosition();
            this.#controller.refresh(this.#client);
        });
        const unlisten = [
            // Pointer (mouse) hover + keyboard focus. Synthetic mouse events fired after a
            // touch tap are ignored via #touchActive so touch never drives the hover path.
            this.#renderer.listen(trigger, 'mouseenter', () => !this.#touchActive && this.#controller.request(this.#client)),
            this.#renderer.listen(trigger, 'mouseleave', () => !this.#touchActive && this.#controller.release(this.#client)),
            this.#renderer.listen(trigger, 'focus', () => {
                if (matchesFocusVisible(trigger))
                    this.#controller.request(this.#client, true);
            }),
            this.#renderer.listen(trigger, 'blur', () => this.#hide()),
            this.#renderer.listen(trigger, 'keydown.escape', () => this.#hide()),
            // Touch long-press.
            this.#renderer.listen(trigger, 'pointerdown', (e) => this.#onPointerDown(e)),
            this.#renderer.listen(trigger, 'pointermove', (e) => this.#onPointerMove(e)),
            this.#renderer.listen(trigger, 'pointerup', () => this.#endPress()),
            this.#renderer.listen(trigger, 'pointercancel', () => this.#endPress()),
            this.#renderer.listen(trigger, 'pointerleave', () => this.#endPress()),
            this.#renderer.listen(trigger, 'click', (e) => this.#onClick(e)),
            this.#renderer.listen(trigger, 'contextmenu', (e) => this.#onContextMenu(e)),
        ];
        this.#destroyRef.onDestroy(() => {
            unlisten.forEach((fn) => fn());
            this.#clearPressTimer();
            this.#hide();
        });
    }
    #hide() {
        this.#disarmDismiss();
        this.#controller.release(this.#client, true);
    }
    // --- Touch long-press -------------------------------------------------------
    #onPointerDown(event) {
        if (event.pointerType !== 'touch') {
            return;
        }
        this.#touchActive = true;
        this.#suppressClick = false;
        this.#pressStart = { x: event.clientX, y: event.clientY };
        const trigger = this.#elRef.nativeElement;
        // Suppress the iOS long-press callout / selection magnifier for the press.
        this.#renderer.setStyle(trigger, '-webkit-touch-callout', 'none');
        this.#renderer.setStyle(trigger, 'user-select', 'none');
        this.#pressTimer = setTimeout(() => {
            this.#pressTimer = null;
            this.#suppressClick = true;
            this.#controller.request(this.#client, true);
            this.#armDismiss();
        }, LONG_PRESS_MS);
    }
    #onPointerMove(event) {
        if (!this.#pressStart) {
            return;
        }
        const dx = Math.abs(event.clientX - this.#pressStart.x);
        const dy = Math.abs(event.clientY - this.#pressStart.y);
        if (dx > MOVE_TOLERANCE_PX || dy > MOVE_TOLERANCE_PX) {
            this.#clearPressTimer();
        }
    }
    #endPress() {
        this.#clearPressTimer();
        this.#pressStart = null;
        const trigger = this.#elRef.nativeElement;
        this.#renderer.removeStyle(trigger, '-webkit-touch-callout');
        this.#renderer.removeStyle(trigger, 'user-select');
        // Keep #touchActive set briefly so the synthesized mouse events that follow a
        // touch tap don't drive the hover path; clear it on the next tick.
        setTimeout(() => (this.#touchActive = false));
    }
    #clearPressTimer() {
        if (this.#pressTimer !== null) {
            clearTimeout(this.#pressTimer);
            this.#pressTimer = null;
        }
    }
    #onClick(event) {
        if (this.#suppressClick) {
            // A long-press opened the tooltip — don't trigger the element's own action.
            event.preventDefault();
            event.stopImmediatePropagation();
            this.#suppressClick = false;
            return;
        }
        // A real activation (mouse/keyboard). Dismiss the tooltip: the trigger often
        // becomes disabled, navigates, or re-renders on click, in which case `mouseleave`
        // never fires and the tooltip would otherwise stay stuck on screen.
        this.#hide();
    }
    #onContextMenu(event) {
        // Block the Android long-press context menu while a touch press is active.
        if (this.#touchActive) {
            event.preventDefault();
        }
    }
    // --- Light dismiss (touch-shown tooltip) ------------------------------------
    #armDismiss() {
        if (this.#dismiss.length) {
            return;
        }
        const onPointerDown = (e) => {
            const target = e.target;
            const trigger = this.#elRef.nativeElement;
            if (target && (trigger.contains(target) || this.#controller.element?.contains(target))) {
                return;
            }
            this.#hide();
        };
        const onScroll = () => this.#hide();
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('scroll', onScroll, { capture: true, passive: true });
        this.#dismiss.push(() => document.removeEventListener('pointerdown', onPointerDown, true), () => document.removeEventListener('scroll', onScroll, true));
    }
    #disarmDismiss() {
        this.#dismiss.forEach((fn) => fn());
        this.#dismiss = [];
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Tooltip, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.7", type: Tooltip, isStandalone: true, selector: "[ommTooltip]", inputs: { ommTooltip: { classPropertyName: "ommTooltip", publicName: "ommTooltip", isSignal: true, isRequired: true, transformFunction: null }, tipPosition: { classPropertyName: "tipPosition", publicName: "tipPosition", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Tooltip, decorators: [{
            type: Directive,
            args: [{
                    selector: '[ommTooltip]',
                    standalone: true,
                }]
        }], ctorParameters: () => [], propDecorators: { ommTooltip: [{ type: i0.Input, args: [{ isSignal: true, alias: "ommTooltip", required: true }] }], tipPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "tipPosition", required: false }] }] } });

/**
 * Holds the actions shown by the app's {@link ActionBar}. Pages register
 * their actions while they are alive; the most recent registration wins, and
 * releasing it brings the previous one back. That lets a dialog or nested
 * route take the bar over for a while.
 *
 * Pages usually call {@link injectActionBar} instead of using this directly.
 */
class ActionBarService {
    #stack = signal([], ...(ngDevMode ? [{ debugName: "#stack" }] : /* istanbul ignore next */ []));
    /** The actions of the topmost registration (empty when there is none). */
    actions = computed(() => {
        const stack = this.#stack();
        return stack.length ? stack[stack.length - 1].actions() : [];
    }, ...(ngDevMode ? [{ debugName: "actions" }] : /* istanbul ignore next */ []));
    /**
     * Shows `actions` until the returned function is called. Pass a signal to
     * update the actions in place: the bar animates between the old and new set.
     */
    register(actions) {
        const entry = { actions: isSignal(actions) ? actions : signal(actions) };
        this.#stack.update((s) => [...s, entry]);
        return () => this.#stack.update((s) => s.filter((e) => e !== entry));
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ActionBarService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ActionBarService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ActionBarService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });
/**
 * Registers the calling component's actions with the app's action bar for as
 * long as the component lives. `actions` is reactive: read signals in it and
 * the bar follows, e.g. to swap in selection actions.
 *
 * Must run in an injection context (a constructor or field initializer).
 *
 * ```ts
 * constructor() {
 *   injectActionBar(() => this.selection().length
 *     ? [{ id: 'delete', label: 'Delete', icon: TrashIcon, weight: 'primary', run: () => this.delete() }]
 *     : [{ id: 'add', label: 'Add', icon: PlusIcon, weight: 'primary', run: () => this.add() }]);
 * }
 * ```
 */
function injectActionBar(actions) {
    const release = inject(ActionBarService).register(computed(actions));
    inject(DestroyRef).onDestroy(release);
}

/** Class Angular puts on an element while its leave animation runs. */
const LEAVE_CLASS = 'omm-action-bar-leave';
/**
 * The page's main interaction area, docked to the bottom of the screen.
 *
 * The `primary` action floats as a button at the bar's top edge, set in from
 * the inline-start side so it stays in thumb reach on phones; with
 * `showLabel` it also shows its label. The other actions sit in a group right
 * after it (or, with `groupPosition="start"`, right before it), in the order
 * given. Every action
 * has an `[ommTooltip]` with its label; since all tooltips share one element,
 * moving along the bar slides that tooltip from action to action, and a
 * highlight follows the pointer through the group.
 *
 * Actions are data and keyed by `id`. When the set changes (another page, a
 * selection mode) actions that stay keep their element, new ones grow in, old
 * ones collapse out, and a changed primary action morphs its icon in place.
 *
 * Place one bar in the app shell and let pages register their actions with
 * {@link injectActionBar}; or pass `actions` directly to use it stand-alone.
 *
 * ```html
 * <omm-action-bar />                      <!-- shows ActionBarService.actions() -->
 * <omm-action-bar [actions]="actions" />  <!-- stand-alone -->
 * ```
 */
class ActionBar {
    /** Actions to show. When not set, the bar shows what pages registered with the {@link ActionBarService}. */
    actions = input(undefined, ...(ngDevMode ? [{ debugName: "actions" }] : /* istanbul ignore next */ []));
    /**
     * Which side of the primary action the group of other actions sits on.
     * `end` (the default) suits a page's tools; `start` suits a pair where the
     * group holds the way out, e.g. cancel before done. Either way the primary
     * action keeps its place.
     */
    groupPosition = input('end', ...(ngDevMode ? [{ debugName: "groupPosition" }] : /* istanbul ignore next */ []));
    #service = inject(ActionBarService);
    #source = computed(() => this.actions() ?? this.#service.actions(), ...(ngDevMode ? [{ debugName: "#source" }] : /* istanbul ignore next */ []));
    primary = computed(() => this.#source().find((a) => a.weight === 'primary'), ...(ngDevMode ? [{ debugName: "primary" }] : /* istanbul ignore next */ []));
    /** The primary action as a one-item list, so its icon can be keyed by id and morph. */
    primaryIcon = computed(() => {
        const p = this.primary();
        return p ? [p] : [];
    }, ...(ngDevMode ? [{ debugName: "primaryIcon" }] : /* istanbul ignore next */ []));
    rest = computed(() => {
        const p = this.primary();
        return this.#source().filter((a) => a !== p);
    }, ...(ngDevMode ? [{ debugName: "rest" }] : /* istanbul ignore next */ []));
    /** Changes only when actions come, go or move, not when the source re-emits the same set. */
    #layoutKey = computed(() => this.#source()
        .map((a) => a.id)
        .join('\u0000'), ...(ngDevMode ? [{ debugName: "#layoutKey" }] : /* istanbul ignore next */ []));
    group = viewChild('group', ...(ngDevMode ? [{ debugName: "group" }] : /* istanbul ignore next */ []));
    hlVisible = signal(false, ...(ngDevMode ? [{ debugName: "hlVisible" }] : /* istanbul ignore next */ []));
    /** Set while the highlight appears, so it lands without sliding in from the last spot. */
    hlSnap = signal(false, ...(ngDevMode ? [{ debugName: "hlSnap" }] : /* istanbul ignore next */ []));
    hlX = signal(0, ...(ngDevMode ? [{ debugName: "hlX" }] : /* istanbul ignore next */ []));
    hlW = signal(0, ...(ngDevMode ? [{ debugName: "hlW" }] : /* istanbul ignore next */ []));
    constructor() {
        // Items are about to move, so the highlight would sit in the wrong spot.
        effect(() => {
            this.#layoutKey();
            untracked(() => this.hlVisible.set(false));
        });
    }
    run(action) {
        if (!action.disabled)
            action.run();
    }
    onPointerOver(e) {
        if (e.pointerType === 'touch')
            return;
        const group = this.group()?.nativeElement;
        const item = e.target?.closest('[data-action-id]');
        if (!group || !item || !group.contains(item) || item.classList.contains(LEAVE_CLASS)) {
            return;
        }
        const g = group.getBoundingClientRect();
        const r = item.getBoundingClientRect();
        if (!this.hlVisible()) {
            this.hlSnap.set(true);
            requestAnimationFrame(() => this.hlSnap.set(false));
        }
        this.hlX.set(r.left - g.left);
        this.hlW.set(r.width);
        this.hlVisible.set(true);
    }
    onPointerLeave() {
        this.hlVisible.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ActionBar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: ActionBar, isStandalone: true, selector: "omm-action-bar", inputs: { actions: { classPropertyName: "actions", publicName: "actions", isSignal: true, isRequired: false, transformFunction: null }, groupPosition: { classPropertyName: "groupPosition", publicName: "groupPosition", isSignal: true, isRequired: false, transformFunction: null } }, viewQueries: [{ propertyName: "group", first: true, predicate: ["group"], descendants: true, isSignal: true }], ngImport: i0, template: "<div\r\n  class=\"omm-action-bar-cluster\"\r\n  [attr.data-group]=\"groupPosition()\"\r\n  (pointerover)=\"onPointerOver($event)\"\r\n  (pointerleave)=\"onPointerLeave()\"\r\n>\r\n  <!-- The group is rendered on the side it shows, so reading and tab order follow\r\n       the screen. Changing sides swaps one group out for the other. -->\r\n  @if (groupPosition() === 'start' && rest().length) {\r\n    <ng-container [ngTemplateOutlet]=\"groupTpl\" />\r\n  }\r\n\r\n  @if (primary(); as p) {\r\n    <!-- Kept while there is any primary action, so a new one morphs its icon in place. -->\r\n    <button\r\n      type=\"button\"\r\n      class=\"omm-action omm-action--primary\"\r\n      [class.omm-action--labelled]=\"p.showLabel\"\r\n      [attr.data-action-id]=\"p.id\"\r\n      [attr.aria-label]=\"p.label\"\r\n      [ommTooltip]=\"p.label\"\r\n      tipPosition=\"top\"\r\n      [disabled]=\"p.disabled\"\r\n      (click)=\"run(p)\"\r\n      animate.enter=\"omm-action-bar-enter\"\r\n      animate.leave=\"omm-action-bar-leave\"\r\n    >\r\n      <span class=\"omm-action-bar-icon-box\">\r\n        @for (a of primaryIcon(); track a.id) {\r\n          <span\r\n            class=\"omm-action-bar-icon\"\r\n            animate.enter=\"omm-action-bar-icon-enter\"\r\n            animate.leave=\"omm-action-bar-icon-leave\"\r\n            ><lucide-icon [img]=\"a.icon\"\r\n          /></span>\r\n        }\r\n      </span>\r\n      @if (p.showLabel) {\r\n        <span\r\n          class=\"omm-action-bar-label\"\r\n          animate.enter=\"omm-action-bar-label-enter\"\r\n          animate.leave=\"omm-action-bar-label-leave\"\r\n          >{{ p.label }}</span\r\n        >\r\n      }\r\n    </button>\r\n  }\r\n\r\n  @if (groupPosition() === 'end' && rest().length) {\r\n    <ng-container [ngTemplateOutlet]=\"groupTpl\" />\r\n  }\r\n</div>\r\n\r\n<ng-template #groupTpl>\r\n  <div\r\n    class=\"omm-action-bar-group\"\r\n    #group\r\n    animate.enter=\"omm-action-bar-group-enter\"\r\n    animate.leave=\"omm-action-bar-group-leave\"\r\n  >\r\n    <span\r\n      class=\"omm-action-bar-highlight\"\r\n      aria-hidden=\"true\"\r\n      [class.visible]=\"hlVisible()\"\r\n      [class.snap]=\"hlSnap()\"\r\n      [style.translate.px]=\"hlX()\"\r\n      [style.width.px]=\"hlW()\"\r\n    ></span>\r\n    @for (a of rest(); track a.id) {\r\n      <button\r\n        type=\"button\"\r\n        class=\"omm-action\"\r\n        [attr.data-action-id]=\"a.id\"\r\n        [attr.data-weight]=\"a.weight ?? 'normal'\"\r\n        [attr.aria-label]=\"a.label\"\r\n        [ommTooltip]=\"a.label\"\r\n        tipPosition=\"top\"\r\n        [disabled]=\"a.disabled\"\r\n        (click)=\"run(a)\"\r\n        animate.enter=\"omm-action-bar-enter\"\r\n        animate.leave=\"omm-action-bar-leave\"\r\n      >\r\n        <lucide-icon [img]=\"a.icon\" />\r\n      </button>\r\n    }\r\n  </div>\r\n</ng-template>\r\n", styles: ["omm-action-bar{--omm-action-bar-offset: 21%;--omm-action-bar-fab-size: calc(var(--omm-spacing) * 2 + 24px);--omm-action-bar-item-size: calc(var(--omm-spacing) + 24px);--omm-action-bar-group-padding: var(--omm-spacing-xs);--omm-action-bar-gap: var(--omm-spacing);--omm-action-bar-height: var(--omm-action-bar-fab-size);display:block;position:relative;block-size:var(--omm-action-bar-height);background-color:var(--omm-surface);box-shadow:0 0 var(--omm-action-bar-fab-size) var(--omm-action-bar-fab-size) var(--omm-surface)}.omm-action-bar-cluster{position:absolute;z-index:1;inset-inline-start:var(--omm-action-bar-offset);inset-block-start:calc(var(--omm-action-bar-fab-size) / -2);block-size:var(--omm-action-bar-fab-size);display:flex;align-items:center}omm-action-bar .omm-action{display:flex;align-items:center;justify-content:center;padding:0;margin:0;font:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}omm-action-bar .omm-action:disabled,omm-action-bar .omm-action[aria-disabled=true]{opacity:.4;cursor:default}omm-action-bar .omm-action--primary{position:relative;flex:none;margin-inline-end:var(--omm-action-bar-gap);inline-size:var(--omm-action-bar-fab-size);block-size:var(--omm-action-bar-fab-size);color:var(--omm-on-surface-inverted);background-color:var(--omm-surface-inverted);border:1px solid transparent;border-radius:var(--omm-corner);overflow:clip;interpolate-size:allow-keywords;transition:box-shadow .15s ease,border-color .15s ease,inline-size var(--omm-spring-move),padding var(--omm-spring-move)}omm-action-bar .omm-action--primary:not(:disabled):hover,omm-action-bar .omm-action--primary:focus-visible{border-color:var(--omm-outline);box-shadow:0 0 0 4px var(--omm-overlay)}omm-action-bar .omm-action--primary:focus-visible{box-shadow:0 0 0 5px var(--omm-overlay)}.omm-action-bar-icon-box{position:relative;flex:none;inline-size:24px;block-size:24px}omm-action-bar .omm-action--primary.omm-action--labelled{inline-size:auto;justify-content:start;gap:calc(var(--omm-spacing) / 2);padding-inline:calc((var(--omm-action-bar-fab-size) - 24px) / 2 - 1px) var(--omm-spacing)}.omm-action-bar-label{white-space:nowrap;font-weight:600}.omm-action-bar-cluster[data-group=start]>.omm-action-bar-group{position:absolute;inset-inline-end:calc(100% + var(--omm-action-bar-gap))}.omm-action-bar-group{--_item-corner: max(var(--omm-corner) - var(--omm-action-bar-group-padding), 2px);position:relative;display:flex;align-items:center;gap:2px;padding:var(--omm-action-bar-group-padding);background-color:var(--omm-pane-surface);border-radius:var(--omm-corner);box-shadow:0 0 0 2px var(--omm-overlay-weak)}.omm-action-bar-group .omm-action{position:relative;flex:none;inline-size:var(--omm-action-bar-item-size);block-size:var(--omm-action-bar-item-size);color:var(--omm-text-muted);background:none;border:none;border-radius:var(--_item-corner);transition:color .15s ease}.omm-action-bar-group .omm-action:not(:disabled):hover,.omm-action-bar-group .omm-action:focus-visible{color:var(--omm-text)}.omm-action-bar-group .omm-action:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px}.omm-action-bar-group .omm-action[data-weight=high]{color:var(--omm-text);margin-inline-end:var(--omm-spacing)}.omm-action-bar-highlight{position:absolute;inset-block-start:var(--omm-action-bar-group-padding);left:0;block-size:var(--omm-action-bar-item-size);border-radius:var(--_item-corner);background-color:var(--omm-overlay-weak);pointer-events:none;opacity:0;scale:.85;transition:opacity .15s ease,scale var(--omm-spring-settle),translate var(--omm-spring-move),width var(--omm-spring-move)}.omm-action-bar-highlight.visible{opacity:1;scale:1}.omm-action-bar-highlight.snap{transition-property:opacity,scale}@media(prefers-reduced-motion:reduce){.omm-action-bar-highlight{transition-property:opacity;scale:1}}.omm-action-bar-icon{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}omm-action-bar .omm-action-bar-enter{animation:omm-action-bar-grow var(--omm-spring-settle) both}omm-action-bar .omm-action-bar-leave{pointer-events:none;animation:omm-action-bar-shrink .22s cubic-bezier(.4,0,1,1) both}@keyframes omm-action-bar-grow{0%{inline-size:0;margin-inline-end:0;opacity:0;scale:.5}}@keyframes omm-action-bar-shrink{to{inline-size:0;margin-inline-end:0;opacity:0;scale:.5}}omm-action-bar .omm-action-bar-group-enter{animation:omm-action-bar-pop-in var(--omm-spring-settle) both}omm-action-bar .omm-action-bar-group-leave{pointer-events:none;animation:omm-action-bar-pop-out .22s cubic-bezier(.4,0,1,1) both}@keyframes omm-action-bar-pop-in{0%{opacity:0;scale:.8}}@keyframes omm-action-bar-pop-out{to{opacity:0;scale:.8}}omm-action-bar .omm-action-bar-label-enter{animation:omm-action-bar-fade-in .2s 60ms ease both}omm-action-bar .omm-action-bar-label-leave{position:absolute;inset-inline-start:calc((var(--omm-action-bar-fab-size) - 24px) / 2 + 24px + var(--omm-spacing) / 2);animation:omm-action-bar-fade-out .12s ease both}omm-action-bar .omm-action-bar-icon-enter{animation:omm-action-bar-icon-in var(--omm-spring-move) both}omm-action-bar .omm-action-bar-icon-leave{animation:omm-action-bar-icon-out .18s cubic-bezier(.4,0,1,1) both}@keyframes omm-action-bar-icon-in{0%{opacity:0;rotate:-90deg;scale:.4}}@keyframes omm-action-bar-icon-out{to{opacity:0;rotate:90deg;scale:.4}}@media(prefers-reduced-motion:reduce){omm-action-bar .omm-action-bar-enter,omm-action-bar .omm-action-bar-group-enter,omm-action-bar .omm-action-bar-icon-enter{animation-name:omm-action-bar-fade-in;animation-duration:.15s}omm-action-bar .omm-action-bar-leave,omm-action-bar .omm-action-bar-group-leave,omm-action-bar .omm-action-bar-icon-leave{animation-name:omm-action-bar-fade-out;animation-duration:.15s}}@keyframes omm-action-bar-fade-in{0%{opacity:0}}@keyframes omm-action-bar-fade-out{to{opacity:0}}\n"], dependencies: [{ kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }, { kind: "directive", type: Tooltip, selector: "[ommTooltip]", inputs: ["ommTooltip", "tipPosition"] }], encapsulation: i0.ViewEncapsulation.None });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ActionBar, decorators: [{
            type: Component,
            args: [{ selector: 'omm-action-bar', imports: [NgTemplateOutlet, LucideAngularModule, Tooltip], encapsulation: ViewEncapsulation.None, template: "<div\r\n  class=\"omm-action-bar-cluster\"\r\n  [attr.data-group]=\"groupPosition()\"\r\n  (pointerover)=\"onPointerOver($event)\"\r\n  (pointerleave)=\"onPointerLeave()\"\r\n>\r\n  <!-- The group is rendered on the side it shows, so reading and tab order follow\r\n       the screen. Changing sides swaps one group out for the other. -->\r\n  @if (groupPosition() === 'start' && rest().length) {\r\n    <ng-container [ngTemplateOutlet]=\"groupTpl\" />\r\n  }\r\n\r\n  @if (primary(); as p) {\r\n    <!-- Kept while there is any primary action, so a new one morphs its icon in place. -->\r\n    <button\r\n      type=\"button\"\r\n      class=\"omm-action omm-action--primary\"\r\n      [class.omm-action--labelled]=\"p.showLabel\"\r\n      [attr.data-action-id]=\"p.id\"\r\n      [attr.aria-label]=\"p.label\"\r\n      [ommTooltip]=\"p.label\"\r\n      tipPosition=\"top\"\r\n      [disabled]=\"p.disabled\"\r\n      (click)=\"run(p)\"\r\n      animate.enter=\"omm-action-bar-enter\"\r\n      animate.leave=\"omm-action-bar-leave\"\r\n    >\r\n      <span class=\"omm-action-bar-icon-box\">\r\n        @for (a of primaryIcon(); track a.id) {\r\n          <span\r\n            class=\"omm-action-bar-icon\"\r\n            animate.enter=\"omm-action-bar-icon-enter\"\r\n            animate.leave=\"omm-action-bar-icon-leave\"\r\n            ><lucide-icon [img]=\"a.icon\"\r\n          /></span>\r\n        }\r\n      </span>\r\n      @if (p.showLabel) {\r\n        <span\r\n          class=\"omm-action-bar-label\"\r\n          animate.enter=\"omm-action-bar-label-enter\"\r\n          animate.leave=\"omm-action-bar-label-leave\"\r\n          >{{ p.label }}</span\r\n        >\r\n      }\r\n    </button>\r\n  }\r\n\r\n  @if (groupPosition() === 'end' && rest().length) {\r\n    <ng-container [ngTemplateOutlet]=\"groupTpl\" />\r\n  }\r\n</div>\r\n\r\n<ng-template #groupTpl>\r\n  <div\r\n    class=\"omm-action-bar-group\"\r\n    #group\r\n    animate.enter=\"omm-action-bar-group-enter\"\r\n    animate.leave=\"omm-action-bar-group-leave\"\r\n  >\r\n    <span\r\n      class=\"omm-action-bar-highlight\"\r\n      aria-hidden=\"true\"\r\n      [class.visible]=\"hlVisible()\"\r\n      [class.snap]=\"hlSnap()\"\r\n      [style.translate.px]=\"hlX()\"\r\n      [style.width.px]=\"hlW()\"\r\n    ></span>\r\n    @for (a of rest(); track a.id) {\r\n      <button\r\n        type=\"button\"\r\n        class=\"omm-action\"\r\n        [attr.data-action-id]=\"a.id\"\r\n        [attr.data-weight]=\"a.weight ?? 'normal'\"\r\n        [attr.aria-label]=\"a.label\"\r\n        [ommTooltip]=\"a.label\"\r\n        tipPosition=\"top\"\r\n        [disabled]=\"a.disabled\"\r\n        (click)=\"run(a)\"\r\n        animate.enter=\"omm-action-bar-enter\"\r\n        animate.leave=\"omm-action-bar-leave\"\r\n      >\r\n        <lucide-icon [img]=\"a.icon\" />\r\n      </button>\r\n    }\r\n  </div>\r\n</ng-template>\r\n", styles: ["omm-action-bar{--omm-action-bar-offset: 21%;--omm-action-bar-fab-size: calc(var(--omm-spacing) * 2 + 24px);--omm-action-bar-item-size: calc(var(--omm-spacing) + 24px);--omm-action-bar-group-padding: var(--omm-spacing-xs);--omm-action-bar-gap: var(--omm-spacing);--omm-action-bar-height: var(--omm-action-bar-fab-size);display:block;position:relative;block-size:var(--omm-action-bar-height);background-color:var(--omm-surface);box-shadow:0 0 var(--omm-action-bar-fab-size) var(--omm-action-bar-fab-size) var(--omm-surface)}.omm-action-bar-cluster{position:absolute;z-index:1;inset-inline-start:var(--omm-action-bar-offset);inset-block-start:calc(var(--omm-action-bar-fab-size) / -2);block-size:var(--omm-action-bar-fab-size);display:flex;align-items:center}omm-action-bar .omm-action{display:flex;align-items:center;justify-content:center;padding:0;margin:0;font:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}omm-action-bar .omm-action:disabled,omm-action-bar .omm-action[aria-disabled=true]{opacity:.4;cursor:default}omm-action-bar .omm-action--primary{position:relative;flex:none;margin-inline-end:var(--omm-action-bar-gap);inline-size:var(--omm-action-bar-fab-size);block-size:var(--omm-action-bar-fab-size);color:var(--omm-on-surface-inverted);background-color:var(--omm-surface-inverted);border:1px solid transparent;border-radius:var(--omm-corner);overflow:clip;interpolate-size:allow-keywords;transition:box-shadow .15s ease,border-color .15s ease,inline-size var(--omm-spring-move),padding var(--omm-spring-move)}omm-action-bar .omm-action--primary:not(:disabled):hover,omm-action-bar .omm-action--primary:focus-visible{border-color:var(--omm-outline);box-shadow:0 0 0 4px var(--omm-overlay)}omm-action-bar .omm-action--primary:focus-visible{box-shadow:0 0 0 5px var(--omm-overlay)}.omm-action-bar-icon-box{position:relative;flex:none;inline-size:24px;block-size:24px}omm-action-bar .omm-action--primary.omm-action--labelled{inline-size:auto;justify-content:start;gap:calc(var(--omm-spacing) / 2);padding-inline:calc((var(--omm-action-bar-fab-size) - 24px) / 2 - 1px) var(--omm-spacing)}.omm-action-bar-label{white-space:nowrap;font-weight:600}.omm-action-bar-cluster[data-group=start]>.omm-action-bar-group{position:absolute;inset-inline-end:calc(100% + var(--omm-action-bar-gap))}.omm-action-bar-group{--_item-corner: max(var(--omm-corner) - var(--omm-action-bar-group-padding), 2px);position:relative;display:flex;align-items:center;gap:2px;padding:var(--omm-action-bar-group-padding);background-color:var(--omm-pane-surface);border-radius:var(--omm-corner);box-shadow:0 0 0 2px var(--omm-overlay-weak)}.omm-action-bar-group .omm-action{position:relative;flex:none;inline-size:var(--omm-action-bar-item-size);block-size:var(--omm-action-bar-item-size);color:var(--omm-text-muted);background:none;border:none;border-radius:var(--_item-corner);transition:color .15s ease}.omm-action-bar-group .omm-action:not(:disabled):hover,.omm-action-bar-group .omm-action:focus-visible{color:var(--omm-text)}.omm-action-bar-group .omm-action:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px}.omm-action-bar-group .omm-action[data-weight=high]{color:var(--omm-text);margin-inline-end:var(--omm-spacing)}.omm-action-bar-highlight{position:absolute;inset-block-start:var(--omm-action-bar-group-padding);left:0;block-size:var(--omm-action-bar-item-size);border-radius:var(--_item-corner);background-color:var(--omm-overlay-weak);pointer-events:none;opacity:0;scale:.85;transition:opacity .15s ease,scale var(--omm-spring-settle),translate var(--omm-spring-move),width var(--omm-spring-move)}.omm-action-bar-highlight.visible{opacity:1;scale:1}.omm-action-bar-highlight.snap{transition-property:opacity,scale}@media(prefers-reduced-motion:reduce){.omm-action-bar-highlight{transition-property:opacity;scale:1}}.omm-action-bar-icon{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}omm-action-bar .omm-action-bar-enter{animation:omm-action-bar-grow var(--omm-spring-settle) both}omm-action-bar .omm-action-bar-leave{pointer-events:none;animation:omm-action-bar-shrink .22s cubic-bezier(.4,0,1,1) both}@keyframes omm-action-bar-grow{0%{inline-size:0;margin-inline-end:0;opacity:0;scale:.5}}@keyframes omm-action-bar-shrink{to{inline-size:0;margin-inline-end:0;opacity:0;scale:.5}}omm-action-bar .omm-action-bar-group-enter{animation:omm-action-bar-pop-in var(--omm-spring-settle) both}omm-action-bar .omm-action-bar-group-leave{pointer-events:none;animation:omm-action-bar-pop-out .22s cubic-bezier(.4,0,1,1) both}@keyframes omm-action-bar-pop-in{0%{opacity:0;scale:.8}}@keyframes omm-action-bar-pop-out{to{opacity:0;scale:.8}}omm-action-bar .omm-action-bar-label-enter{animation:omm-action-bar-fade-in .2s 60ms ease both}omm-action-bar .omm-action-bar-label-leave{position:absolute;inset-inline-start:calc((var(--omm-action-bar-fab-size) - 24px) / 2 + 24px + var(--omm-spacing) / 2);animation:omm-action-bar-fade-out .12s ease both}omm-action-bar .omm-action-bar-icon-enter{animation:omm-action-bar-icon-in var(--omm-spring-move) both}omm-action-bar .omm-action-bar-icon-leave{animation:omm-action-bar-icon-out .18s cubic-bezier(.4,0,1,1) both}@keyframes omm-action-bar-icon-in{0%{opacity:0;rotate:-90deg;scale:.4}}@keyframes omm-action-bar-icon-out{to{opacity:0;rotate:90deg;scale:.4}}@media(prefers-reduced-motion:reduce){omm-action-bar .omm-action-bar-enter,omm-action-bar .omm-action-bar-group-enter,omm-action-bar .omm-action-bar-icon-enter{animation-name:omm-action-bar-fade-in;animation-duration:.15s}omm-action-bar .omm-action-bar-leave,omm-action-bar .omm-action-bar-group-leave,omm-action-bar .omm-action-bar-icon-leave{animation-name:omm-action-bar-fade-out;animation-duration:.15s}}@keyframes omm-action-bar-fade-in{0%{opacity:0}}@keyframes omm-action-bar-fade-out{to{opacity:0}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { actions: [{ type: i0.Input, args: [{ isSignal: true, alias: "actions", required: false }] }], groupPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "groupPosition", required: false }] }], group: [{ type: i0.ViewChild, args: ['group', { isSignal: true }] }] } });

class BottomSheet {
    ariaLabel = input(...(ngDevMode ? [undefined, { debugName: "ariaLabel" }] : /* istanbul ignore next */ []));
    /**
     * On a wide viewport, show a centred panel instead of a sheet along the
     * bottom edge. A full-width strip suits a phone held in one hand; on a
     * desktop window it stretches short content across the whole screen.
     */
    panelOnWide = input(false, { ...(ngDevMode ? { debugName: "panelOnWide" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    closed = output();
    dlg = viewChild.required('dlg');
    open() {
        this.dlg().nativeElement.showModal();
    }
    close() {
        this.dlg().nativeElement.close();
    }
    onClose() {
        this.closed.emit();
    }
    onBackdropClick(e) {
        if (e.target === this.dlg().nativeElement)
            this.close();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: BottomSheet, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.2.0", version: "21.2.7", type: BottomSheet, isStandalone: true, selector: "omm-bottom-sheet", inputs: { ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: true, isRequired: false, transformFunction: null }, panelOnWide: { classPropertyName: "panelOnWide", publicName: "panelOnWide", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { closed: "closed" }, viewQueries: [{ propertyName: "dlg", first: true, predicate: ["dlg"], descendants: true, isSignal: true }], ngImport: i0, template: "<dialog\r\n    #dlg\r\n    class=\"bottom-sheet\"\r\n    [class.panel-on-wide]=\"panelOnWide()\"\r\n    [attr.aria-label]=\"ariaLabel()\"\r\n    (close)=\"onClose()\"\r\n    (click)=\"onBackdropClick($event)\">\r\n    <div class=\"sheet\">\r\n        <div class=\"grabber\" aria-hidden=\"true\"></div>\r\n        <div class=\"content\">\r\n            <ng-content></ng-content>\r\n        </div>\r\n    </div>\r\n</dialog>\r\n", styles: [":host{display:contents}dialog.bottom-sheet{inset:auto 0 0;margin:0;padding:0;width:100%;max-width:100vw;min-width:0;background:transparent;border:0;outline:0;box-shadow:none;border-radius:0;overflow:visible;opacity:0;transform:translateY(100%);transition:opacity .25s ease-out,transform .25s ease-out,overlay .25s allow-discrete,display .25s allow-discrete}dialog.bottom-sheet[open]{opacity:1;transform:translateY(0)}@starting-style{dialog.bottom-sheet[open]{opacity:0;transform:translateY(100%)}}@media(prefers-reduced-motion:reduce){dialog.bottom-sheet{transform:none}dialog.bottom-sheet[open]{transform:none}@starting-style{dialog.bottom-sheet[open]{transform:none}}}dialog.bottom-sheet::backdrop{background-color:transparent;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);transition:background-color .25s ease-out,overlay .25s allow-discrete,display .25s allow-discrete}dialog.bottom-sheet[open]::backdrop{background-color:color-mix(in srgb,var(--omm-surface) 40%,transparent)}@starting-style{dialog.bottom-sheet[open]::backdrop{background-color:transparent}}dialog.bottom-sheet .sheet{padding-block-end:var(--omm-safe-area-bottom);background:var(--omm-pane-surface);color:var(--omm-text);border-top-left-radius:var(--omm-spacing-l);border-top-right-radius:var(--omm-spacing-l);max-height:85vh;display:flex;flex-direction:column;overflow:hidden}dialog.bottom-sheet .grabber{width:36px;height:4px;margin:8px auto;border-radius:2px;background:var(--omm-outline);flex:0 0 auto}dialog.bottom-sheet .content{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column}@media(min-width:600px){dialog.bottom-sheet.panel-on-wide{inset:0;margin:auto;width:min(36rem,100vw - 2 * var(--omm-spacing-l));height:fit-content;transform:translateY(var(--omm-spacing-l))}dialog.bottom-sheet.panel-on-wide[open]{transform:translateY(0)}@starting-style{dialog.bottom-sheet.panel-on-wide[open]{transform:translateY(var(--omm-spacing-l))}}dialog.bottom-sheet.panel-on-wide .sheet{padding-block-end:0;border-radius:var(--omm-spacing-l)}dialog.bottom-sheet.panel-on-wide .grabber{display:none}}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: BottomSheet, decorators: [{
            type: Component,
            args: [{ selector: 'omm-bottom-sheet', imports: [], changeDetection: ChangeDetectionStrategy.OnPush, template: "<dialog\r\n    #dlg\r\n    class=\"bottom-sheet\"\r\n    [class.panel-on-wide]=\"panelOnWide()\"\r\n    [attr.aria-label]=\"ariaLabel()\"\r\n    (close)=\"onClose()\"\r\n    (click)=\"onBackdropClick($event)\">\r\n    <div class=\"sheet\">\r\n        <div class=\"grabber\" aria-hidden=\"true\"></div>\r\n        <div class=\"content\">\r\n            <ng-content></ng-content>\r\n        </div>\r\n    </div>\r\n</dialog>\r\n", styles: [":host{display:contents}dialog.bottom-sheet{inset:auto 0 0;margin:0;padding:0;width:100%;max-width:100vw;min-width:0;background:transparent;border:0;outline:0;box-shadow:none;border-radius:0;overflow:visible;opacity:0;transform:translateY(100%);transition:opacity .25s ease-out,transform .25s ease-out,overlay .25s allow-discrete,display .25s allow-discrete}dialog.bottom-sheet[open]{opacity:1;transform:translateY(0)}@starting-style{dialog.bottom-sheet[open]{opacity:0;transform:translateY(100%)}}@media(prefers-reduced-motion:reduce){dialog.bottom-sheet{transform:none}dialog.bottom-sheet[open]{transform:none}@starting-style{dialog.bottom-sheet[open]{transform:none}}}dialog.bottom-sheet::backdrop{background-color:transparent;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);transition:background-color .25s ease-out,overlay .25s allow-discrete,display .25s allow-discrete}dialog.bottom-sheet[open]::backdrop{background-color:color-mix(in srgb,var(--omm-surface) 40%,transparent)}@starting-style{dialog.bottom-sheet[open]::backdrop{background-color:transparent}}dialog.bottom-sheet .sheet{padding-block-end:var(--omm-safe-area-bottom);background:var(--omm-pane-surface);color:var(--omm-text);border-top-left-radius:var(--omm-spacing-l);border-top-right-radius:var(--omm-spacing-l);max-height:85vh;display:flex;flex-direction:column;overflow:hidden}dialog.bottom-sheet .grabber{width:36px;height:4px;margin:8px auto;border-radius:2px;background:var(--omm-outline);flex:0 0 auto}dialog.bottom-sheet .content{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column}@media(min-width:600px){dialog.bottom-sheet.panel-on-wide{inset:0;margin:auto;width:min(36rem,100vw - 2 * var(--omm-spacing-l));height:fit-content;transform:translateY(var(--omm-spacing-l))}dialog.bottom-sheet.panel-on-wide[open]{transform:translateY(0)}@starting-style{dialog.bottom-sheet.panel-on-wide[open]{transform:translateY(var(--omm-spacing-l))}}dialog.bottom-sheet.panel-on-wide .sheet{padding-block-end:0;border-radius:var(--omm-spacing-l)}dialog.bottom-sheet.panel-on-wide .grabber{display:none}}\n"] }]
        }], propDecorators: { ariaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaLabel", required: false }] }], panelOnWide: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelOnWide", required: false }] }], closed: [{ type: i0.Output, args: ["closed"] }], dlg: [{ type: i0.ViewChild, args: ['dlg', { isSignal: true }] }] } });

/**
 * Checkbox wrapping a native `<input type="checkbox">`, styled to match the
 * design system. The native input stays in the accessibility tree (label,
 * focus and keyboard behaviour are the browser's), while a custom box + tick
 * are drawn over it.
 *
 * Works three ways:
 *  - standalone signal binding: `[(checked)]="mySignal"`
 *  - one-way + event: `[checked]="x" (checkedChange)="…"`
 *  - reactive/template forms: `formControlName` / `[(ngModel)]` via `ControlValueAccessor`.
 *
 * The label is projected: `<omm-checkbox>Accept terms</omm-checkbox>`.
 */
class Checkbox {
    /** Checked state; two-way bindable and driven by forms via `ControlValueAccessor`. */
    checked = model(false, ...(ngDevMode ? [{ debugName: "checked" }] : /* istanbul ignore next */ []));
    /** Disabled state; also set by forms through `setDisabledState`. */
    disabled = model(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    /** Mixed/partial state — shows a dash and takes visual precedence over `checked`. */
    indeterminate = input(false, ...(ngDevMode ? [{ debugName: "indeterminate" }] : /* istanbul ignore next */ []));
    required = input(false, ...(ngDevMode ? [{ debugName: "required" }] : /* istanbul ignore next */ []));
    /** Accessible name when there is no projected label (icon-only checkbox). */
    ariaLabel = input(...(ngDevMode ? [undefined, { debugName: "ariaLabel" }] : /* istanbul ignore next */ []));
    checkIcon = Check;
    indeterminateIcon = Minus;
    inputRef = viewChild.required('input');
    #onChange = () => { };
    #onTouched = () => { };
    constructor() {
        // `indeterminate` is a DOM property with no attribute equivalent, so mirror it manually.
        effect(() => {
            this.inputRef().nativeElement.indeterminate = this.indeterminate();
        });
    }
    onToggle(event) {
        if (this.disabled())
            return;
        const next = event.target.checked;
        this.checked.set(next);
        this.#onChange(next);
        this.#onTouched();
    }
    onBlur() {
        this.#onTouched();
    }
    // ControlValueAccessor
    writeValue(value) {
        this.checked.set(!!value);
    }
    registerOnChange(fn) {
        this.#onChange = fn;
    }
    registerOnTouched(fn) {
        this.#onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Checkbox, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.2.0", version: "21.2.7", type: Checkbox, isStandalone: true, selector: "omm-checkbox", inputs: { checked: { classPropertyName: "checked", publicName: "checked", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, indeterminate: { classPropertyName: "indeterminate", publicName: "indeterminate", isSignal: true, isRequired: false, transformFunction: null }, required: { classPropertyName: "required", publicName: "required", isSignal: true, isRequired: false, transformFunction: null }, ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { checked: "checkedChange", disabled: "disabledChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => Checkbox),
                multi: true,
            },
        ], viewQueries: [{ propertyName: "inputRef", first: true, predicate: ["input"], descendants: true, isSignal: true }], ngImport: i0, template: "<label class=\"omm-checkbox\" [class.disabled]=\"disabled()\">\r\n    <span class=\"control\">\r\n        <input #input type=\"checkbox\" [checked]=\"checked()\" [disabled]=\"disabled()\"\r\n            [required]=\"required()\" [attr.aria-label]=\"ariaLabel() || null\"\r\n            (change)=\"onToggle($event)\" (blur)=\"onBlur()\" />\r\n        <lucide-icon class=\"mark\" [img]=\"indeterminate() ? indeterminateIcon : checkIcon\" data-size=\"sm\"\r\n            [strokeWidth]=\"3\" aria-hidden=\"true\"></lucide-icon>\r\n    </span>\r\n    <span class=\"label\"><ng-content></ng-content></span>\r\n</label>\r\n", styles: [":host{display:inline-flex}.omm-checkbox{display:inline-flex;flex-flow:row;align-items:center;gap:var(--omm-spacing);cursor:pointer;color:var(--omm-text);line-height:1.3}.omm-checkbox.disabled{cursor:not-allowed;opacity:.5}.omm-checkbox .control{position:relative;flex:0 0 auto;display:inline-flex;width:1.25em;height:1.25em}.omm-checkbox input{appearance:none;-webkit-appearance:none;margin:0;width:100%;height:100%;border:2px solid var(--omm-text);border-radius:var(--omm-corner-xs);background:var(--omm-surface);cursor:inherit;transition:background-color .12s ease,border-color .12s ease}.omm-checkbox input:checked,.omm-checkbox input:indeterminate{background:var(--omm-surface-inverted);color:var(--omm-on-surface-inverted)}.omm-checkbox input:focus-visible{outline:2px solid var(--omm-accent);outline-offset:2px}.omm-checkbox .mark{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--omm-on-accent);pointer-events:none;opacity:0}.omm-checkbox input:checked~.mark,.omm-checkbox input:indeterminate~.mark{opacity:1}.omm-checkbox .label:empty{display:none}\n"], dependencies: [{ kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Checkbox, decorators: [{
            type: Component,
            args: [{ selector: 'omm-checkbox', imports: [LucideAngularModule], providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => Checkbox),
                            multi: true,
                        },
                    ], template: "<label class=\"omm-checkbox\" [class.disabled]=\"disabled()\">\r\n    <span class=\"control\">\r\n        <input #input type=\"checkbox\" [checked]=\"checked()\" [disabled]=\"disabled()\"\r\n            [required]=\"required()\" [attr.aria-label]=\"ariaLabel() || null\"\r\n            (change)=\"onToggle($event)\" (blur)=\"onBlur()\" />\r\n        <lucide-icon class=\"mark\" [img]=\"indeterminate() ? indeterminateIcon : checkIcon\" data-size=\"sm\"\r\n            [strokeWidth]=\"3\" aria-hidden=\"true\"></lucide-icon>\r\n    </span>\r\n    <span class=\"label\"><ng-content></ng-content></span>\r\n</label>\r\n", styles: [":host{display:inline-flex}.omm-checkbox{display:inline-flex;flex-flow:row;align-items:center;gap:var(--omm-spacing);cursor:pointer;color:var(--omm-text);line-height:1.3}.omm-checkbox.disabled{cursor:not-allowed;opacity:.5}.omm-checkbox .control{position:relative;flex:0 0 auto;display:inline-flex;width:1.25em;height:1.25em}.omm-checkbox input{appearance:none;-webkit-appearance:none;margin:0;width:100%;height:100%;border:2px solid var(--omm-text);border-radius:var(--omm-corner-xs);background:var(--omm-surface);cursor:inherit;transition:background-color .12s ease,border-color .12s ease}.omm-checkbox input:checked,.omm-checkbox input:indeterminate{background:var(--omm-surface-inverted);color:var(--omm-on-surface-inverted)}.omm-checkbox input:focus-visible{outline:2px solid var(--omm-accent);outline-offset:2px}.omm-checkbox .mark{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--omm-on-accent);pointer-events:none;opacity:0}.omm-checkbox input:checked~.mark,.omm-checkbox input:indeterminate~.mark{opacity:1}.omm-checkbox .label:empty{display:none}\n"] }]
        }], ctorParameters: () => [], propDecorators: { checked: [{ type: i0.Input, args: [{ isSignal: true, alias: "checked", required: false }] }, { type: i0.Output, args: ["checkedChange"] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }, { type: i0.Output, args: ["disabledChange"] }], indeterminate: [{ type: i0.Input, args: [{ isSignal: true, alias: "indeterminate", required: false }] }], required: [{ type: i0.Input, args: [{ isSignal: true, alias: "required", required: false }] }], ariaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaLabel", required: false }] }], inputRef: [{ type: i0.ViewChild, args: ['input', { isSignal: true }] }] } });

/** Angular's LOCALE_ID when the app never set one. */
const ANGULAR_DEFAULT_LOCALE = 'en-US';
function isValidLocale(tag) {
    if (!tag)
        return false;
    try {
        return Intl.getCanonicalLocales(tag).length > 0;
    }
    catch {
        return false;
    }
}
function browserLocale() {
    return typeof navigator !== 'undefined' && isValidLocale(navigator.language)
        ? navigator.language
        : undefined;
}
/**
 * Picks the locale omm-ui components format and parse with, in this order:
 *
 * 1. `explicit` (a component's `locale` input),
 * 2. the ngx-translate language. A bare language (`de`) takes the browser's region
 *    when the browser speaks the same language (`de` + `de-AT` → `de-AT`),
 * 3. Angular's `LOCALE_ID`, unless it is the untouched default `en-US`,
 * 4. `navigator.language`,
 * 5. `en-US`.
 */
function resolveUiLocale(sources) {
    const { explicit, translateLang, localeId, navigatorLang } = sources;
    if (isValidLocale(explicit))
        return explicit;
    if (isValidLocale(translateLang)) {
        if (!translateLang.includes('-') && isValidLocale(navigatorLang)) {
            const nav = new Intl.Locale(navigatorLang);
            if (nav.language === new Intl.Locale(translateLang).language)
                return navigatorLang;
        }
        return translateLang;
    }
    if (isValidLocale(localeId) && localeId !== ANGULAR_DEFAULT_LOCALE)
        return localeId;
    if (isValidLocale(navigatorLang))
        return navigatorLang;
    return isValidLocale(localeId) ? localeId : ANGULAR_DEFAULT_LOCALE;
}
/**
 * The app-wide UI locale (see {@link resolveUiLocale}). Follows ngx-translate's
 * `onLangChange`; works without a `TranslateService` too.
 */
class UiLocale {
    #translate = inject(TranslateService, { optional: true });
    #localeId = inject(LOCALE_ID);
    #lang = signal(this.#translate?.getCurrentLang() || null, ...(ngDevMode ? [{ debugName: "#lang" }] : /* istanbul ignore next */ []));
    /** The resolved locale, without a component override. */
    current = computed(() => resolveUiLocale({
        translateLang: this.#lang(),
        localeId: this.#localeId,
        navigatorLang: browserLocale(),
    }), ...(ngDevMode ? [{ debugName: "current" }] : /* istanbul ignore next */ []));
    constructor() {
        const sub = this.#translate?.onLangChange.subscribe((e) => this.#lang.set(e.lang || null));
        inject(DestroyRef).onDestroy(() => sub?.unsubscribe());
    }
    /** `explicit` if it is a valid locale tag, else {@link current}. */
    resolve(explicit) {
        return isValidLocale(explicit) ? explicit : this.current();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: UiLocale, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: UiLocale, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: UiLocale, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }], ctorParameters: () => [] });
/** A signal of the locale a component should use, given its own `locale` input. */
function injectUiLocale(explicit) {
    const ui = inject(UiLocale);
    return computed(() => ui.resolve(explicit()));
}
// ── Amounts ───────────────────────────────────────────────────────────────────
function separators(locale) {
    const parts = new Intl.NumberFormat(locale).formatToParts(1234567.8);
    return {
        decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.',
        group: parts.find((p) => p.type === 'group')?.value ?? ',',
    };
}
/** Fraction digits a currency uses (EUR 2, JPY 0). Falls back to 2. */
function currencyFractionDigits(currency, locale = 'en-US') {
    try {
        return (new Intl.NumberFormat(locale, { style: 'currency', currency }).resolvedOptions()
            .maximumFractionDigits ?? 2);
    }
    catch {
        return 2;
    }
}
/** Formats an amount as a plain localized number with the given fraction digits. */
function formatAmount(value, locale, fractionDigits = 2, useGrouping = true) {
    return new Intl.NumberFormat(locale, {
        style: 'decimal',
        useGrouping,
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
    }).format(value);
}
const SPACES = /[\s    ]/g;
const MINUS = /[−‒–﹣－]/g;
const APOSTROPHES = ["'", '’'];
function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
/** Digits only, or digits grouped in threes by exactly one of `groupChars`. */
function parseIntegerPart(s, groupChars) {
    if (s === '')
        return '0';
    if (/^\d+$/.test(s))
        return s;
    const used = new Set([...s].filter((c) => !/\d/.test(c)));
    if (used.size !== 1)
        return null;
    const sep = [...used][0];
    if (!groupChars.includes(sep))
        return null;
    const grouped = new RegExp(`^\\d{1,3}(?:${escapeRegex(sep)}\\d{3})+$`);
    return grouped.test(s) ? s.split(sep).join('') : null;
}
function roundTo(value, digits) {
    const sign = value < 0 ? -1 : 1;
    const rounded = Number(Math.round(Number(`${Math.abs(value)}e${digits}`)) + `e-${digits}`);
    return rounded === 0 ? 0 : sign * rounded;
}
/**
 * Parses a typed amount. Tolerant of the "other" decimal separator:
 *
 * - if the input contains the locale's decimal separator, that is the decimal;
 * - else a single `.` or `,` followed by 1–2 digits at the end is the decimal
 *   (`12.50` in German is 12.5, `12,50` in English is 12.5);
 * - otherwise separators count as grouping only in groups of three (`1.234` in
 *   German is 1234); anything else is rejected.
 *
 * Accepts a leading or trailing `-` (also U+2212), currency symbols and spaces
 * (including NBSP and narrow NBSP). Rounds to `fractionDigits`. Returns `null`
 * for empty or unparseable input.
 */
function parseAmount(raw, options) {
    if (raw == null)
        return null;
    const { locale, fractionDigits = 2, currency } = options;
    let s = String(raw).replace(MINUS, '-');
    if (currency) {
        for (const display of ['symbol', 'narrowSymbol', 'code']) {
            try {
                const sym = new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: display })
                    .formatToParts(0)
                    .find((p) => p.type === 'currency')?.value;
                if (sym && /\D/.test(sym))
                    s = s.split(sym).join('');
            }
            catch {
                // unknown currency code
            }
        }
    }
    s = s.replace(/\p{Sc}/gu, '').replace(SPACES, '');
    if (!s)
        return null;
    let negative = false;
    if (s.startsWith('-')) {
        negative = true;
        s = s.slice(1);
    }
    else if (s.endsWith('-')) {
        negative = true;
        s = s.slice(0, -1);
    }
    if (!/^[\d.,'’]*\d[\d.,'’]*$/.test(s))
        return null;
    const { decimal, group } = separators(locale);
    const other = decimal === ',' ? '.' : ',';
    let decimalChar = null;
    if (s.includes(decimal)) {
        decimalChar = decimal;
    }
    else if (s.split(other).length === 2 && new RegExp(`${escapeRegex(other)}\\d{1,2}$`).test(s)) {
        decimalChar = other;
    }
    let intPart = s;
    let fracPart = '';
    if (decimalChar) {
        const idx = s.indexOf(decimalChar);
        if (s.indexOf(decimalChar, idx + 1) !== -1)
            return null;
        intPart = s.slice(0, idx);
        fracPart = s.slice(idx + 1);
        if (!/^\d*$/.test(fracPart))
            return null;
    }
    const groupChars = [group, '.', ',', ...APOSTROPHES].filter((c) => c !== decimalChar);
    const digits = parseIntegerPart(intPart, groupChars);
    if (digits === null)
        return null;
    const n = Number(`${digits}.${fracPart || '0'}`);
    if (!Number.isFinite(n))
        return null;
    return roundTo(negative ? -n : n, fractionDigits);
}

let nextId$2 = 0;
class CurrencyInput {
    currency = input('EUR', ...(ngDevMode ? [{ debugName: "currency" }] : /* istanbul ignore next */ []));
    /** BCP 47 locale for display and parsing. Defaults to the app's UI locale. */
    locale = input(null, ...(ngDevMode ? [{ debugName: "locale" }] : /* istanbul ignore next */ []));
    resolvedLocale = injectUiLocale(this.locale);
    value = signal(null, ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    displayValue = signal('', ...(ngDevMode ? [{ debugName: "displayValue" }] : /* istanbul ignore next */ []));
    disabled = signal(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    focused = signal(false, ...(ngDevMode ? [{ debugName: "focused" }] : /* istanbul ignore next */ []));
    uid = nextId$2++;
    inputId = `omm-currency-input-${this.uid}`;
    descriptionId = `omm-currency-desc-${this.uid}`;
    fractionDigits = computed(() => currencyFractionDigits(this.currency(), this.resolvedLocale()), ...(ngDevMode ? [{ debugName: "fractionDigits" }] : /* istanbul ignore next */ []));
    /** Localized currency name for the input's description ("Euro"), or the ISO code. */
    currencyName = computed(() => {
        const code = this.currency();
        try {
            return new Intl.DisplayNames([this.resolvedLocale()], { type: 'currency' }).of(code) ?? code;
        }
        catch {
            return code;
        }
    }, ...(ngDevMode ? [{ debugName: "currencyName" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    constructor() {
        // Re-format when the locale or currency changes (e.g. ngx-translate `use()`).
        effect(() => {
            this.resolvedLocale();
            this.fractionDigits();
            untracked(() => {
                const val = this.value();
                if (!this.focused() && val !== null)
                    this.displayValue.set(this.formatNumber(val));
            });
        });
    }
    // ControlValueAccessor
    writeValue(value) {
        const n = typeof value === 'number' && Number.isFinite(value) ? value : null;
        this.value.set(n);
        if (!this.focused()) {
            this.displayValue.set(n !== null ? this.formatNumber(n) : '');
        }
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled.set(isDisabled);
    }
    // Validator
    validate(_control) {
        const raw = this.displayValue();
        if (raw.trim() && this.value() === null) {
            return { currencyInvalid: { value: raw } };
        }
        return null;
    }
    // Event handlers
    onFocus() {
        this.focused.set(true);
        const val = this.value();
        if (val !== null) {
            this.displayValue.set(formatAmount(val, this.resolvedLocale(), this.fractionDigits(), false));
        }
    }
    onInput(event) {
        const raw = event.target.value;
        this.displayValue.set(raw);
        const parsed = parseAmount(raw, {
            locale: this.resolvedLocale(),
            fractionDigits: this.fractionDigits(),
            currency: this.currency(),
        });
        this.value.set(parsed);
        this.onChange(parsed);
    }
    onBlur() {
        this.focused.set(false);
        this.onTouched();
        const val = this.value();
        if (val !== null) {
            this.displayValue.set(this.formatNumber(val));
        }
    }
    formatNumber(value) {
        return formatAmount(value, this.resolvedLocale(), this.fractionDigits());
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: CurrencyInput, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.7", type: CurrencyInput, isStandalone: true, selector: "omm-currency-input", inputs: { currency: { classPropertyName: "currency", publicName: "currency", isSignal: true, isRequired: false, transformFunction: null }, locale: { classPropertyName: "locale", publicName: "locale", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.data-symbol": "currency()" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => CurrencyInput),
                multi: true,
            },
            {
                provide: NG_VALIDATORS,
                useExisting: forwardRef(() => CurrencyInput),
                multi: true,
            },
        ], ngImport: i0, template: "<input type=\"text\" inputmode=\"decimal\" [id]=\"inputId\"\n    [attr.aria-describedby]=\"descriptionId\"\n    [value]=\"displayValue()\" [disabled]=\"disabled()\" (focus)=\"onFocus()\"\n    (input)=\"onInput($event)\" (blur)=\"onBlur()\" />\n<span hidden [id]=\"descriptionId\">{{ 'omm.ui.currency-input.description' | translate: { currency: currencyName() } }}</span>\n", styles: [":host{display:flex;align-items:center;gap:var(--omm-spacing-s)}:host input{flex:1}:host:before{content:attr(data-symbol)}\n"], dependencies: [{ kind: "pipe", type: TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: CurrencyInput, decorators: [{
            type: Component,
            args: [{ selector: 'omm-currency-input', standalone: true, imports: [TranslatePipe], providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => CurrencyInput),
                            multi: true,
                        },
                        {
                            provide: NG_VALIDATORS,
                            useExisting: forwardRef(() => CurrencyInput),
                            multi: true,
                        },
                    ], host: {
                        '[attr.data-symbol]': 'currency()',
                    }, template: "<input type=\"text\" inputmode=\"decimal\" [id]=\"inputId\"\n    [attr.aria-describedby]=\"descriptionId\"\n    [value]=\"displayValue()\" [disabled]=\"disabled()\" (focus)=\"onFocus()\"\n    (input)=\"onInput($event)\" (blur)=\"onBlur()\" />\n<span hidden [id]=\"descriptionId\">{{ 'omm.ui.currency-input.description' | translate: { currency: currencyName() } }}</span>\n", styles: [":host{display:flex;align-items:center;gap:var(--omm-spacing-s)}:host input{flex:1}:host:before{content:attr(data-symbol)}\n"] }]
        }], ctorParameters: () => [], propDecorators: { currency: [{ type: i0.Input, args: [{ isSignal: true, alias: "currency", required: false }] }], locale: [{ type: i0.Input, args: [{ isSignal: true, alias: "locale", required: false }] }] } });

/**
 * On-screen numeric PIN entry: a masked dot display over an underline plus a
 * 1–9 / 0 / backspace keypad. Implements ControlValueAccessor so it drops into
 * reactive forms (`[formControl]` / `formControlName`) with a string value of
 * the entered digits. Physical-keyboard input (digits, Backspace, Enter) is
 * handled too for desktop/a11y.
 */
class PinPad {
    /** Fixed PIN length: the number of outlined slots, and the auto-submit threshold. */
    length = input(4, ...(ngDevMode ? [{ debugName: "length" }] : /* istanbul ignore next */ []));
    /** Accessible name for the keypad group; defaults to the translated "PIN entry". */
    ariaLabel = input(...(ngDevMode ? [undefined, { debugName: "ariaLabel" }] : /* istanbul ignore next */ []));
    defaultAriaLabel = toSignal(inject(TranslateService).stream(_('omm.ui.pin-pad.label')), { initialValue: '' });
    /** Focus the keypad on first render so a physical keyboard works immediately. */
    autofocus = input(true, { ...(ngDevMode ? { debugName: "autofocus" } : /* istanbul ignore next */ {}), transform: (v) => v !== false && v !== 'false' });
    /**
     * When true, the filled dots play a subtle looping wave to signal that entry
     * is being processed (e.g. a PIN is being verified / a vault unlocked).
     */
    verifying = input(false, { ...(ngDevMode ? { debugName: "verifying" } : /* istanbul ignore next */ {}), transform: (v) => v !== false && v !== 'false' });
    #host = inject(ElementRef);
    resetIcon = DeleteIcon;
    constructor() {
        afterNextRender(() => {
            if (this.autofocus())
                this.focus();
        });
    }
    /** Move keyboard focus to the keypad so digit/Backspace/Enter keys are captured. */
    focus() {
        this.#host.nativeElement.focus({ preventScroll: true });
    }
    /** Emits the value once it reaches {@link maxLength} (e.g. to auto-advance). */
    filled = output();
    /** Emits on an Enter keypress, so hosts can treat it as "submit". */
    submitted = output();
    value = signal('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    disabled = signal(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    /** Slot indices [0..length) — each renders an outlined dot that fills once entered. */
    slots = computed(() => Array.from({ length: this.length() }, (_, i) => i), ...(ngDevMode ? [{ debugName: "slots" }] : /* istanbul ignore next */ []));
    keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    onChange = () => { };
    onTouched = () => { };
    // ControlValueAccessor
    writeValue(v) {
        this.value.set(v ?? '');
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled.set(isDisabled);
    }
    // Interaction
    press(d) {
        if (this.disabled() || this.value().length >= this.length())
            return;
        const next = this.value() + d;
        this.#commit(next);
        // A pointer tap lands focus on the pressed button; pull it back to the host
        // so subsequent physical keystrokes are still captured.
        this.focus();
        // Auto-submit once every slot is filled.
        if (next.length === this.length())
            this.filled.emit(next);
    }
    backspace() {
        if (this.disabled() || !this.value().length)
            return;
        this.#commit(this.value().slice(0, -1));
        this.focus();
    }
    onKeydown(e) {
        if (this.disabled())
            return;
        if (e.key >= '0' && e.key <= '9') {
            this.press(e.key);
            e.preventDefault();
        }
        else if (e.key === 'Backspace') {
            this.backspace();
            e.preventDefault();
        }
        else if (e.key === 'Enter') {
            // Enter on a focused key button activates that button (types its digit);
            // only Enter on the keypad itself submits.
            if (e.target !== this.#host.nativeElement)
                return;
            this.submitted.emit();
        }
    }
    #commit(next) {
        this.value.set(next);
        this.onTouched();
        this.onChange(next);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: PinPad, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: PinPad, isStandalone: true, selector: "omm-pin-pad", inputs: { length: { classPropertyName: "length", publicName: "length", isSignal: true, isRequired: false, transformFunction: null }, ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: true, isRequired: false, transformFunction: null }, autofocus: { classPropertyName: "autofocus", publicName: "autofocus", isSignal: true, isRequired: false, transformFunction: null }, verifying: { classPropertyName: "verifying", publicName: "verifying", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { filled: "filled", submitted: "submitted" }, host: { attributes: { "role": "group", "tabindex": "0" }, listeners: { "keydown": "onKeydown($event)" }, properties: { "attr.aria-label": "ariaLabel() || defaultAriaLabel()", "attr.aria-disabled": "disabled()" }, classAttribute: "omm-pin-pad" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => PinPad),
                multi: true,
            },
        ], ngImport: i0, template: "<div class=\"pin-display\" [class.verifying]=\"verifying()\" aria-hidden=\"true\">\r\n  @for (i of slots(); track i) {\r\n  <span class=\"pin-dot\" [class.filled]=\"i < value().length\" [style.--i]=\"i\"></span>\r\n  }\r\n</div>\r\n<span class=\"sr-only\" aria-live=\"polite\">{{ 'omm.ui.pin-pad.progress' | translate: { n: value().length, total: length() } }}</span>\r\n\r\n<div class=\"pin-keys\">\r\n  @for (k of keys; track k) {\r\n  <button type=\"button\" class=\"pin-key\" (click)=\"press(k)\" [disabled]=\"disabled()\" [attr.aria-label]=\"k\">\r\n    {{ k }}\r\n  </button>\r\n  }\r\n  <span class=\"pin-key-spacer\" aria-hidden=\"true\"></span>\r\n  <button type=\"button\" class=\"pin-key\" (click)=\"press('0')\" [disabled]=\"disabled()\" aria-label=\"0\">\r\n    0\r\n  </button>\r\n  <button type=\"button\" class=\"pin-key pin-backspace\" (click)=\"backspace()\" [disabled]=\"disabled()\" [attr.aria-label]=\"'omm.ui.pin-pad.delete' | translate\">\r\n    <lucide-icon [img]=\"resetIcon\" data-size=\"xl\" />\r\n  </button>\r\n</div>", styles: [":host{display:flex;flex-direction:column;gap:var(--omm-spacing-xl);outline:none}:host(:focus-visible){outline:2px solid var(--omm-accent);outline-offset:2px}.pin-display{display:flex;align-items:center;justify-content:space-around;padding-inline:var(--omm-spacing);min-height:1.25rem}.pin-dot{width:1rem;height:1rem;border-radius:50%;border:2px solid color-mix(in srgb,currentColor 35%,transparent);background:transparent;transition:background-color .12s ease,border-color .12s ease}.pin-dot.filled{background:var(--omm-accent, currentColor);border-color:var(--omm-accent, currentColor);animation:pin-dot-fill .15s ease-out}@keyframes pin-dot-fill{0%{transform:scale(.55)}to{transform:scale(1)}}.pin-display.verifying .pin-dot.filled{animation:pin-dot-verify .9s ease-in-out infinite;animation-delay:calc(var(--i, 0) * .12s)}@keyframes pin-dot-verify{0%,to{transform:scale(1);opacity:1}40%{transform:scale(.25);opacity:.65}}@media(prefers-reduced-motion:reduce){.pin-display.verifying .pin-dot.filled{animation:pin-dot-verify-reduced .9s ease-in-out infinite;animation-delay:calc(var(--i, 0) * .12s)}@keyframes pin-dot-verify-reduced{0%,to{opacity:1}50%{opacity:.6}}}.pin-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--omm-spacing)}.pin-key{display:flex;align-items:center;-webkit-user-select:none;user-select:none;justify-content:center;line-height:1;font-size:var(--h2);background:none;border:none;border-radius:999px;padding:var(--omm-spacing) calc(var(--omm-spacing) * 1.5);cursor:pointer;transition:background-color .12s ease}.pin-key:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.pin-key:active:not(:disabled){background:color-mix(in srgb,currentColor 18%,transparent)}.pin-key:disabled{opacity:.4;cursor:default}.pin-key-spacer{pointer-events:none}.pin-backspace{color:var(--omm-text-muted)}\n"], dependencies: [{ kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }, { kind: "pipe", type: TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: PinPad, decorators: [{
            type: Component,
            args: [{ selector: 'omm-pin-pad', standalone: true, imports: [LucideAngularModule, TranslatePipe], providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => PinPad),
                            multi: true,
                        },
                    ], host: {
                        class: 'omm-pin-pad',
                        role: 'group',
                        tabindex: '0',
                        '[attr.aria-label]': 'ariaLabel() || defaultAriaLabel()',
                        '[attr.aria-disabled]': 'disabled()',
                        '(keydown)': 'onKeydown($event)',
                    }, template: "<div class=\"pin-display\" [class.verifying]=\"verifying()\" aria-hidden=\"true\">\r\n  @for (i of slots(); track i) {\r\n  <span class=\"pin-dot\" [class.filled]=\"i < value().length\" [style.--i]=\"i\"></span>\r\n  }\r\n</div>\r\n<span class=\"sr-only\" aria-live=\"polite\">{{ 'omm.ui.pin-pad.progress' | translate: { n: value().length, total: length() } }}</span>\r\n\r\n<div class=\"pin-keys\">\r\n  @for (k of keys; track k) {\r\n  <button type=\"button\" class=\"pin-key\" (click)=\"press(k)\" [disabled]=\"disabled()\" [attr.aria-label]=\"k\">\r\n    {{ k }}\r\n  </button>\r\n  }\r\n  <span class=\"pin-key-spacer\" aria-hidden=\"true\"></span>\r\n  <button type=\"button\" class=\"pin-key\" (click)=\"press('0')\" [disabled]=\"disabled()\" aria-label=\"0\">\r\n    0\r\n  </button>\r\n  <button type=\"button\" class=\"pin-key pin-backspace\" (click)=\"backspace()\" [disabled]=\"disabled()\" [attr.aria-label]=\"'omm.ui.pin-pad.delete' | translate\">\r\n    <lucide-icon [img]=\"resetIcon\" data-size=\"xl\" />\r\n  </button>\r\n</div>", styles: [":host{display:flex;flex-direction:column;gap:var(--omm-spacing-xl);outline:none}:host(:focus-visible){outline:2px solid var(--omm-accent);outline-offset:2px}.pin-display{display:flex;align-items:center;justify-content:space-around;padding-inline:var(--omm-spacing);min-height:1.25rem}.pin-dot{width:1rem;height:1rem;border-radius:50%;border:2px solid color-mix(in srgb,currentColor 35%,transparent);background:transparent;transition:background-color .12s ease,border-color .12s ease}.pin-dot.filled{background:var(--omm-accent, currentColor);border-color:var(--omm-accent, currentColor);animation:pin-dot-fill .15s ease-out}@keyframes pin-dot-fill{0%{transform:scale(.55)}to{transform:scale(1)}}.pin-display.verifying .pin-dot.filled{animation:pin-dot-verify .9s ease-in-out infinite;animation-delay:calc(var(--i, 0) * .12s)}@keyframes pin-dot-verify{0%,to{transform:scale(1);opacity:1}40%{transform:scale(.25);opacity:.65}}@media(prefers-reduced-motion:reduce){.pin-display.verifying .pin-dot.filled{animation:pin-dot-verify-reduced .9s ease-in-out infinite;animation-delay:calc(var(--i, 0) * .12s)}@keyframes pin-dot-verify-reduced{0%,to{opacity:1}50%{opacity:.6}}}.pin-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--omm-spacing)}.pin-key{display:flex;align-items:center;-webkit-user-select:none;user-select:none;justify-content:center;line-height:1;font-size:var(--h2);background:none;border:none;border-radius:999px;padding:var(--omm-spacing) calc(var(--omm-spacing) * 1.5);cursor:pointer;transition:background-color .12s ease}.pin-key:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.pin-key:active:not(:disabled){background:color-mix(in srgb,currentColor 18%,transparent)}.pin-key:disabled{opacity:.4;cursor:default}.pin-key-spacer{pointer-events:none}.pin-backspace{color:var(--omm-text-muted)}\n"] }]
        }], ctorParameters: () => [], propDecorators: { length: [{ type: i0.Input, args: [{ isSignal: true, alias: "length", required: false }] }], ariaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaLabel", required: false }] }], autofocus: [{ type: i0.Input, args: [{ isSignal: true, alias: "autofocus", required: false }] }], verifying: [{ type: i0.Input, args: [{ isSignal: true, alias: "verifying", required: false }] }], filled: [{ type: i0.Output, args: ["filled"] }], submitted: [{ type: i0.Output, args: ["submitted"] }] } });

/** Pure, locale-aware date helpers behind `DatepickerService`. */
const INPUT_FORMAT = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
};
/** Reference date with distinct day, month and year (25 Dec 2033). */
const REFERENCE = new Date(2033, 11, 25);
/** Formats a date for the text input, always with a 4-digit year ("03.04.2026", "04/03/2026"). */
function formatDateForInput(date, locale) {
    return new Intl.DateTimeFormat(locale, INPUT_FORMAT).format(date);
}
/** Order of day, month and year in the locale's numeric date format. */
function dateOrder(locale) {
    return new Intl.DateTimeFormat(locale, INPUT_FORMAT)
        .formatToParts(REFERENCE)
        .map((p) => p.type)
        .filter((t) => t === 'day' || t === 'month' || t === 'year');
}
/** Placeholder in the locale's order, e.g. "DD.MM.YYYY" or "MM/DD/YYYY". */
function dateFormatPlaceholder(locale) {
    const tokens = { day: 'DD', month: 'MM', year: 'YYYY' };
    return new Intl.DateTimeFormat(locale, INPUT_FORMAT)
        .formatToParts(REFERENCE)
        .map((p) => tokens[p.type] ?? p.value)
        .join('');
}
/**
 * Expands a 2-digit year into the window [today − 80, today + 20] years.
 * In 2026: "30" → 2030, "46" → 2046, "47" → 1947, "85" → 1985.
 */
function expandTwoDigitYear(yy, today = new Date()) {
    const current = today.getFullYear();
    let year = Math.floor(current / 100) * 100 + yy;
    if (year > current + 20)
        year -= 100;
    else if (year < current - 80)
        year += 100;
    return year;
}
/** Local midnight for y/m/d, or null when the day does not exist (31 Feb). */
function localDate(year, month, day) {
    if (month < 1 || month > 12 || day < 1 || day > 31)
        return null;
    const d = new Date(2000, month - 1, day);
    d.setFullYear(year);
    if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day)
        return null;
    return d;
}
const ISO_DATE = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
/**
 * Parses typed input. Accepts ISO `yyyy-mm-dd` (as a local date) and the locale's
 * own numeric order with any separators ("3.4.2026" in German is 3 April).
 * Requires exactly three numbers; 2-digit years use {@link expandTwoDigitYear}.
 */
function parseDateInput(raw, locale, today = new Date()) {
    const s = raw.trim();
    if (!s)
        return null;
    const iso = ISO_DATE.exec(s);
    if (iso)
        return localDate(+iso[1], +iso[2], +iso[3]);
    if (/\p{L}/u.test(s))
        return null;
    const numbers = s.match(/\d+/g);
    if (!numbers || numbers.length !== 3)
        return null;
    const order = dateOrder(locale);
    if (order.length !== 3)
        return null;
    const value = (part) => numbers[order.indexOf(part)];
    const yearText = value('year');
    let year;
    if (yearText.length <= 2)
        year = expandTwoDigitYear(+yearText, today);
    else if (yearText.length === 4)
        year = +yearText;
    else
        return null;
    return localDate(year, +value('month'), +value('day'));
}
/**
 * Normalizes a model value for the datepicker. `null`, `undefined`, `''` and
 * invalid input become `null`; ISO date-only strings become local midnight, full
 * ISO timestamps are parsed as such, other strings are rejected.
 */
function toDateValue(value) {
    if (value == null || value === '')
        return null;
    if (value instanceof Date)
        return isNaN(value.getTime()) ? null : value;
    if (typeof value === 'string') {
        const iso = ISO_DATE.exec(value.trim());
        if (iso)
            return localDate(+iso[1], +iso[2], +iso[3]);
        // Only full ISO timestamps; locale strings are ambiguous for `new Date()`.
        if (!/^\d{4}-\d{2}-\d{2}T/.test(value.trim()))
            return null;
        const d = new Date(value);
        return isNaN(d.getTime()) ? null : d;
    }
    if (typeof value === 'number') {
        const d = new Date(value);
        return isNaN(d.getTime()) ? null : d;
    }
    return null;
}

/**
 * Locale-aware date utilities for the datepicker component.
 * Handles weekday ordering, date formatting/parsing, and locale-specific placeholders
 * using the `Intl` API.
 *
 * Every method takes an optional `locale`; without one it uses the app's UI locale
 * (see `UiLocale`), which follows ngx-translate language changes.
 */
class DatepickerService {
    #uiLocale = inject(UiLocale);
    /** The app-wide UI locale used when no `locale` is passed. */
    get resolvedLocale() {
        return this.#uiLocale.current();
    }
    /** Returns the 7 weekday headers (narrow + long names) starting from the locale's first day of week. */
    getWeekdayHeaders(locale = this.resolvedLocale) {
        const firstDay = this.getFirstDayOfWeek(locale);
        const narrowFmt = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
        const longFmt = new Intl.DateTimeFormat(locale, { weekday: 'long' });
        // Jan 1, 2024 is a Monday (ISO weekday 1)
        const refMonday = new Date(2024, 0, 1);
        const days = [];
        for (let i = 0; i < 7; i++) {
            const dayOffset = (firstDay - 1 + i) % 7;
            const date = new Date(refMonday);
            date.setDate(refMonday.getDate() + dayOffset);
            days.push({
                narrow: narrowFmt.format(date),
                long: longFmt.format(date),
            });
        }
        return days;
    }
    /** Returns first day of week: 1=Monday ... 7=Sunday */
    getFirstDayOfWeek(locale = this.resolvedLocale) {
        try {
            const intlLocale = new Intl.Locale(locale);
            if (typeof intlLocale.getWeekInfo === 'function') {
                return intlLocale.getWeekInfo().firstDay;
            }
            if ('weekInfo' in intlLocale && intlLocale.weekInfo) {
                return intlLocale.weekInfo.firstDay;
            }
        }
        catch {
            // fallback below
        }
        return this.getFirstDayFallback(locale);
    }
    getFirstDayFallback(locale) {
        const sundayFirst = ['en-US', 'en-CA', 'ja', 'ko', 'zh', 'he', 'ar'];
        const lang = locale.split('-')[0];
        if (sundayFirst.includes(locale) || sundayFirst.includes(lang)) {
            return 7; // Sunday
        }
        return 1; // Monday
    }
    /** Formats a date as a localized "Month Year" string (e.g. "April 2026"). */
    getMonthYearLabel(date, locale = this.resolvedLocale) {
        return new Intl.DateTimeFormat(locale, {
            month: 'long',
            year: 'numeric',
        }).format(date);
    }
    /** Formats a date as a full localized string (e.g. "Friday, 3 April 2026"). */
    getFullDateLabel(date, locale = this.resolvedLocale) {
        return new Intl.DateTimeFormat(locale, {
            dateStyle: 'full',
        }).format(date);
    }
    /** Formats a date for the text input, with a 4-digit year ("03.04.2026", "04/03/2026"). */
    formatDateForInput(date, locale = this.resolvedLocale) {
        return formatDateForInput(date, locale);
    }
    /** Returns a locale-specific date format placeholder (e.g. "DD.MM.YYYY" or "MM/DD/YYYY"). */
    getDateFormatPlaceholder(locale = this.resolvedLocale) {
        return dateFormatPlaceholder(locale);
    }
    /**
     * Parses a typed date in the locale's day/month/year order, or ISO `yyyy-mm-dd`,
     * as a local date. Requires three numbers; 2-digit years fall within
     * [today − 80, today + 20] years. Returns `null` on failure.
     */
    parseDateFromInput(raw, locale = this.resolvedLocale) {
        return parseDateInput(raw, locale);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: DatepickerService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: DatepickerService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: DatepickerService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class Calendar {
    localeService = inject(DatepickerService);
    elementRef = inject(ElementRef);
    cdr = inject(ChangeDetectorRef);
    selectedDate = input(null, ...(ngDevMode ? [{ debugName: "selectedDate" }] : /* istanbul ignore next */ []));
    initialFocusDate = input(new Date(), ...(ngDevMode ? [{ debugName: "initialFocusDate" }] : /* istanbul ignore next */ []));
    min = input(null, ...(ngDevMode ? [{ debugName: "min" }] : /* istanbul ignore next */ []));
    /** BCP 47 locale for labels and week layout. Defaults to the app's UI locale. */
    locale = input(null, ...(ngDevMode ? [{ debugName: "locale" }] : /* istanbul ignore next */ []));
    resolvedLocale = injectUiLocale(this.locale);
    dateSelected = output();
    closeRequested = output();
    focusedDate = signal(new Date(), ...(ngDevMode ? [{ debugName: "focusedDate" }] : /* istanbul ignore next */ []));
    weekdayHeaders = computed(() => this.localeService.getWeekdayHeaders(this.resolvedLocale()), ...(ngDevMode ? [{ debugName: "weekdayHeaders" }] : /* istanbul ignore next */ []));
    monthYearLabel = computed(() => this.localeService.getMonthYearLabel(this.focusedDate(), this.resolvedLocale()), ...(ngDevMode ? [{ debugName: "monthYearLabel" }] : /* istanbul ignore next */ []));
    icons = {
        left: ChevronLeftIcon,
        lefts: ChevronsLeftIcon,
        right: ChevronRightIcon,
        rights: ChevronsRightIcon,
    };
    weeks = computed(() => this.generateWeeks(), ...(ngDevMode ? [{ debugName: "weeks" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            const initial = this.initialFocusDate();
            this.focusedDate.set(new Date(initial.getFullYear(), initial.getMonth(), initial.getDate()));
        });
    }
    focusActiveCell() {
        this.cdr.detectChanges();
        const cell = this.elementRef.nativeElement.querySelector('td[tabindex="0"]');
        cell?.focus();
    }
    selectDate(day) {
        if (day.isDisabled)
            return;
        if (day.isOutsideMonth) {
            this.focusedDate.set(day.date);
            return;
        }
        this.dateSelected.emit(day.date);
    }
    navigateMonth(delta) {
        const current = this.focusedDate();
        this.focusedDate.set(new Date(current.getFullYear(), current.getMonth() + delta, 1));
        this.focusActiveCell();
    }
    navigateYear(delta) {
        const current = this.focusedDate();
        this.focusedDate.set(new Date(current.getFullYear() + delta, current.getMonth(), 1));
        this.focusActiveCell();
    }
    onGridKeydown(event) {
        const current = this.focusedDate();
        let handled = true;
        switch (event.key) {
            case 'ArrowRight':
                this.moveFocusClamped(this.addDays(current, 1));
                break;
            case 'ArrowLeft':
                this.moveFocusClamped(this.addDays(current, -1));
                break;
            case 'ArrowDown':
                this.moveFocusClamped(this.addDays(current, 7));
                break;
            case 'ArrowUp':
                this.moveFocusClamped(this.addDays(current, -7));
                break;
            case 'Home':
                this.moveFocusClamped(this.startOfWeek(current));
                break;
            case 'End':
                this.moveFocusClamped(this.endOfWeek(current));
                break;
            case 'PageDown':
                event.shiftKey ? this.moveFocusYear(1) : this.moveFocusMonth(1);
                break;
            case 'PageUp':
                event.shiftKey ? this.moveFocusYear(-1) : this.moveFocusMonth(-1);
                break;
            case 'Enter':
            case ' ':
                if (!this.isBeforeMin(this.focusedDate())) {
                    this.dateSelected.emit(this.focusedDate());
                }
                break;
            default:
                handled = false;
        }
        if (handled) {
            event.preventDefault();
            this.focusActiveCell();
        }
    }
    generateWeeks() {
        const focused = this.focusedDate();
        const year = focused.getFullYear();
        const month = focused.getMonth();
        const selected = this.selectedDate();
        const minDate = this.min();
        const locale = this.resolvedLocale();
        const firstDayOfWeek = this.localeService.getFirstDayOfWeek(locale);
        const firstOfMonth = new Date(year, month, 1);
        const firstOfMonthDow = firstOfMonth.getDay();
        const firstOfMonthIso = firstOfMonthDow === 0 ? 7 : firstOfMonthDow;
        let offset = firstOfMonthIso - firstDayOfWeek;
        if (offset < 0)
            offset += 7;
        const gridStart = new Date(year, month, 1 - offset);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const minNorm = minDate
            ? new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate()).getTime()
            : null;
        const weeks = [];
        for (let w = 0; w < 6; w++) {
            const week = [];
            for (let d = 0; d < 7; d++) {
                const cellDate = new Date(gridStart);
                cellDate.setDate(gridStart.getDate() + w * 7 + d);
                const disabled = minNorm !== null && cellDate.getTime() < minNorm;
                week.push({
                    date: cellDate,
                    dayNumber: cellDate.getDate(),
                    dateIso: this.toIsoString(cellDate),
                    isToday: cellDate.getTime() === today.getTime(),
                    isSelected: this.isSameDay(cellDate, selected),
                    isOutsideMonth: cellDate.getMonth() !== month,
                    isDisabled: disabled,
                    isFocusTarget: this.isSameDay(cellDate, focused),
                    fullLabel: this.localeService.getFullDateLabel(cellDate, locale),
                });
            }
            weeks.push(week);
        }
        return weeks;
    }
    isBeforeMin(date) {
        const minDate = this.min();
        if (!minDate)
            return false;
        const minNorm = new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate());
        return date.getTime() < minNorm.getTime();
    }
    moveFocusClamped(target) {
        if (this.isBeforeMin(target))
            return;
        this.focusedDate.set(target);
    }
    addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }
    startOfWeek(date) {
        const firstDay = this.localeService.getFirstDayOfWeek(this.resolvedLocale());
        const dow = date.getDay();
        const isoDay = dow === 0 ? 7 : dow;
        let diff = isoDay - firstDay;
        if (diff < 0)
            diff += 7;
        return this.addDays(date, -diff);
    }
    endOfWeek(date) {
        return this.addDays(this.startOfWeek(date), 6);
    }
    moveFocusMonth(delta) {
        const current = this.focusedDate();
        const targetMonth = current.getMonth() + delta;
        const maxDay = new Date(current.getFullYear(), targetMonth + 1, 0).getDate();
        const clampedDay = Math.min(current.getDate(), maxDay);
        const target = new Date(current.getFullYear(), targetMonth, clampedDay);
        this.moveFocusClamped(target);
    }
    moveFocusYear(delta) {
        const current = this.focusedDate();
        const targetYear = current.getFullYear() + delta;
        const maxDay = new Date(targetYear, current.getMonth() + 1, 0).getDate();
        const clampedDay = Math.min(current.getDate(), maxDay);
        const target = new Date(targetYear, current.getMonth(), clampedDay);
        this.moveFocusClamped(target);
    }
    isSameDay(a, b) {
        if (!b)
            return false;
        return (a.getFullYear() === b.getFullYear() &&
            a.getMonth() === b.getMonth() &&
            a.getDate() === b.getDate());
    }
    toIsoString(date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Calendar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: Calendar, isStandalone: true, selector: "omm-calendar", inputs: { selectedDate: { classPropertyName: "selectedDate", publicName: "selectedDate", isSignal: true, isRequired: false, transformFunction: null }, initialFocusDate: { classPropertyName: "initialFocusDate", publicName: "initialFocusDate", isSignal: true, isRequired: false, transformFunction: null }, min: { classPropertyName: "min", publicName: "min", isSignal: true, isRequired: false, transformFunction: null }, locale: { classPropertyName: "locale", publicName: "locale", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { dateSelected: "dateSelected", closeRequested: "closeRequested" }, ngImport: i0, template: "<div class=\"app-calendar-header\">\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.previous-year' | translate\" (click)=\"navigateYear(-1)\"\n        class=\"app-calendar-nav-btn\">\n    <lucide-icon aria-hidden=\"true\" [img]=\"icons.lefts\"></lucide-icon>\n    </button>\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.previous-month' | translate\" (click)=\"navigateMonth(-1)\"\n        class=\"app-calendar-nav-btn\">\n    <lucide-icon aria-hidden=\"true\" [img]=\"icons.left\"></lucide-icon>\n    </button>\n    <h2 aria-live=\"polite\" class=\"app-calendar-title\">{{ monthYearLabel() }}</h2>\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.next-month' | translate\" (click)=\"navigateMonth(1)\"\n        class=\"app-calendar-nav-btn\">\n    <lucide-icon aria-hidden=\"true\" [img]=\"icons.right\"></lucide-icon></button>\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.next-year' | translate\" (click)=\"navigateYear(1)\" class=\"app-calendar-nav-btn\">\n        <lucide-icon aria-hidden=\"true\" [img]=\"icons.rights\"></lucide-icon>\n    </button>\n</div>\n\n<table role=\"grid\" (keydown)=\"onGridKeydown($event)\">\n    <thead>\n        <tr>\n            @for (day of weekdayHeaders(); track day.long) {\n            <th scope=\"col\" [abbr]=\"day.long\">{{ day.narrow }}</th>\n            }\n        </tr>\n    </thead>\n    <tbody>\n        @for (week of weeks(); track $index) {\n        <tr>\n            @for (day of week; track day.dateIso) {\n            <td role=\"gridcell\" [attr.tabindex]=\"day.isFocusTarget ? 0 : -1\"\n                [attr.aria-selected]=\"day.isSelected || null\"\n                [attr.aria-disabled]=\"day.isDisabled || day.isOutsideMonth || null\" [attr.aria-label]=\"day.fullLabel\"\n                [class.today]=\"day.isToday\" [class.selected]=\"day.isSelected\" [class.outside-month]=\"day.isOutsideMonth\"\n                [class.disabled]=\"day.isDisabled\" (click)=\"selectDate(day)\">{{ day.dayNumber }}</td>\n            }\n        </tr>\n        }\n    </tbody>\n</table>\n", styles: [":host{display:block;max-width:400px}:host .app-calendar-header{display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:8px}:host .app-calendar-title{font-size:var(--omm-font-size);font-weight:var(--omm-font-weight-strong);margin:0;text-align:center;flex:1;white-space:nowrap}:host .app-calendar-nav-btn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:1px solid transparent;border-radius:var(--omm-corner-xs);background:none;font-size:var(--omm-font-size-l);cursor:pointer;color:inherit}:host .app-calendar-nav-btn:hover{background-color:var(--omm-active-background)}:host .app-calendar-nav-btn:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px}:host table{border-collapse:collapse;width:100%;table-layout:fixed}:host th{padding:4px;font-size:var(--omm-font-size-tiny);font-weight:var(--omm-font-weight-strong);text-align:center;color:var(--omm-text-muted);-webkit-user-select:none;user-select:none}:host td{padding:0;text-align:center;font-size:var(--omm-font-size-muted);cursor:pointer;-webkit-user-select:none;user-select:none;border-radius:var(--omm-corner-xs);position:relative;width:36px;height:36px;line-height:36px}:host td:hover:not(.outside-month):not(.disabled){background-color:var(--omm-active-background)}:host td:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px;z-index:1}:host td.today{font-weight:var(--omm-font-weight-strong);border:1px solid currentColor}:host td.selected{background-color:var(--omm-accent);color:var(--omm-on-accent);font-weight:var(--omm-font-weight-strong)}:host td.selected:hover{background-color:color-mix(in srgb,var(--omm-accent) 88%,var(--omm-text))}:host td.selected:focus-visible{outline-color:var(--omm-text);outline-offset:2px}:host td.outside-month{color:var(--omm-text-muted);cursor:default}:host td.disabled{color:color-mix(in srgb,var(--omm-text-muted) 55%,transparent);cursor:not-allowed;text-decoration:line-through}@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n"], dependencies: [{ kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }, { kind: "pipe", type: TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Calendar, decorators: [{
            type: Component,
            args: [{ selector: 'omm-calendar', imports: [LucideAngularModule, TranslatePipe], template: "<div class=\"app-calendar-header\">\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.previous-year' | translate\" (click)=\"navigateYear(-1)\"\n        class=\"app-calendar-nav-btn\">\n    <lucide-icon aria-hidden=\"true\" [img]=\"icons.lefts\"></lucide-icon>\n    </button>\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.previous-month' | translate\" (click)=\"navigateMonth(-1)\"\n        class=\"app-calendar-nav-btn\">\n    <lucide-icon aria-hidden=\"true\" [img]=\"icons.left\"></lucide-icon>\n    </button>\n    <h2 aria-live=\"polite\" class=\"app-calendar-title\">{{ monthYearLabel() }}</h2>\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.next-month' | translate\" (click)=\"navigateMonth(1)\"\n        class=\"app-calendar-nav-btn\">\n    <lucide-icon aria-hidden=\"true\" [img]=\"icons.right\"></lucide-icon></button>\n    <button type=\"button\" [attr.aria-label]=\"'omm.ui.calendar.next-year' | translate\" (click)=\"navigateYear(1)\" class=\"app-calendar-nav-btn\">\n        <lucide-icon aria-hidden=\"true\" [img]=\"icons.rights\"></lucide-icon>\n    </button>\n</div>\n\n<table role=\"grid\" (keydown)=\"onGridKeydown($event)\">\n    <thead>\n        <tr>\n            @for (day of weekdayHeaders(); track day.long) {\n            <th scope=\"col\" [abbr]=\"day.long\">{{ day.narrow }}</th>\n            }\n        </tr>\n    </thead>\n    <tbody>\n        @for (week of weeks(); track $index) {\n        <tr>\n            @for (day of week; track day.dateIso) {\n            <td role=\"gridcell\" [attr.tabindex]=\"day.isFocusTarget ? 0 : -1\"\n                [attr.aria-selected]=\"day.isSelected || null\"\n                [attr.aria-disabled]=\"day.isDisabled || day.isOutsideMonth || null\" [attr.aria-label]=\"day.fullLabel\"\n                [class.today]=\"day.isToday\" [class.selected]=\"day.isSelected\" [class.outside-month]=\"day.isOutsideMonth\"\n                [class.disabled]=\"day.isDisabled\" (click)=\"selectDate(day)\">{{ day.dayNumber }}</td>\n            }\n        </tr>\n        }\n    </tbody>\n</table>\n", styles: [":host{display:block;max-width:400px}:host .app-calendar-header{display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:8px}:host .app-calendar-title{font-size:var(--omm-font-size);font-weight:var(--omm-font-weight-strong);margin:0;text-align:center;flex:1;white-space:nowrap}:host .app-calendar-nav-btn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:1px solid transparent;border-radius:var(--omm-corner-xs);background:none;font-size:var(--omm-font-size-l);cursor:pointer;color:inherit}:host .app-calendar-nav-btn:hover{background-color:var(--omm-active-background)}:host .app-calendar-nav-btn:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px}:host table{border-collapse:collapse;width:100%;table-layout:fixed}:host th{padding:4px;font-size:var(--omm-font-size-tiny);font-weight:var(--omm-font-weight-strong);text-align:center;color:var(--omm-text-muted);-webkit-user-select:none;user-select:none}:host td{padding:0;text-align:center;font-size:var(--omm-font-size-muted);cursor:pointer;-webkit-user-select:none;user-select:none;border-radius:var(--omm-corner-xs);position:relative;width:36px;height:36px;line-height:36px}:host td:hover:not(.outside-month):not(.disabled){background-color:var(--omm-active-background)}:host td:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px;z-index:1}:host td.today{font-weight:var(--omm-font-weight-strong);border:1px solid currentColor}:host td.selected{background-color:var(--omm-accent);color:var(--omm-on-accent);font-weight:var(--omm-font-weight-strong)}:host td.selected:hover{background-color:color-mix(in srgb,var(--omm-accent) 88%,var(--omm-text))}:host td.selected:focus-visible{outline-color:var(--omm-text);outline-offset:2px}:host td.outside-month{color:var(--omm-text-muted);cursor:default}:host td.disabled{color:color-mix(in srgb,var(--omm-text-muted) 55%,transparent);cursor:not-allowed;text-decoration:line-through}@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { selectedDate: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedDate", required: false }] }], initialFocusDate: [{ type: i0.Input, args: [{ isSignal: true, alias: "initialFocusDate", required: false }] }], min: [{ type: i0.Input, args: [{ isSignal: true, alias: "min", required: false }] }], locale: [{ type: i0.Input, args: [{ isSignal: true, alias: "locale", required: false }] }], dateSelected: [{ type: i0.Output, args: ["dateSelected"] }], closeRequested: [{ type: i0.Output, args: ["closeRequested"] }] } });

class Datepicker {
    icon = Calendar1Icon;
    localeService = inject(DatepickerService);
    min = input(null, ...(ngDevMode ? [{ debugName: "min" }] : /* istanbul ignore next */ []));
    /** BCP 47 locale for display and parsing. Defaults to the app's UI locale. */
    locale = input(null, ...(ngDevMode ? [{ debugName: "locale" }] : /* istanbul ignore next */ []));
    /** Accessible name of the text input. */
    ariaLabel = input(null, ...(ngDevMode ? [{ debugName: "ariaLabel" }] : /* istanbul ignore next */ []));
    /** `aria-invalid` of the text input. Defaults to `true` while the text can't be parsed. */
    ariaInvalid = input(null, ...(ngDevMode ? [{ debugName: "ariaInvalid" }] : /* istanbul ignore next */ []));
    /** `aria-describedby` of the text input, e.g. the id of a hint or error. */
    ariaDescribedby = input(null, ...(ngDevMode ? [{ debugName: "ariaDescribedby" }] : /* istanbul ignore next */ []));
    resolvedLocale = injectUiLocale(this.locale);
    selectedDate = signal(null, ...(ngDevMode ? [{ debugName: "selectedDate" }] : /* istanbul ignore next */ []));
    inputValue = signal('', ...(ngDevMode ? [{ debugName: "inputValue" }] : /* istanbul ignore next */ []));
    disabled = signal(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    calendarDialog = viewChild.required('calendarDialog');
    triggerButton = viewChild.required('triggerButton');
    calendarRef = viewChild.required(Calendar);
    dateFormatPlaceholder = computed(() => this.localeService.getDateFormatPlaceholder(this.resolvedLocale()), ...(ngDevMode ? [{ debugName: "dateFormatPlaceholder" }] : /* istanbul ignore next */ []));
    /** The full date for the choose button's label, or null when nothing is selected. */
    selectedDateLabel = computed(() => {
        const date = this.selectedDate();
        return date ? this.localeService.getFullDateLabel(date, this.resolvedLocale()) : null;
    }, ...(ngDevMode ? [{ debugName: "selectedDateLabel" }] : /* istanbul ignore next */ []));
    inputAriaInvalid = computed(() => {
        const explicit = this.ariaInvalid();
        if (explicit !== null)
            return String(explicit);
        return this.inputValue().trim() && !this.selectedDate() ? 'true' : null;
    }, ...(ngDevMode ? [{ debugName: "inputAriaInvalid" }] : /* istanbul ignore next */ []));
    initialFocusDate = computed(() => this.selectedDate() ?? new Date(), ...(ngDevMode ? [{ debugName: "initialFocusDate" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    constructor() {
        // Re-format the shown date when the locale changes (e.g. ngx-translate `use()`).
        effect(() => {
            const locale = this.resolvedLocale();
            const date = untracked(this.selectedDate);
            if (date)
                this.inputValue.set(this.localeService.formatDateForInput(date, locale));
        });
    }
    writeValue(value) {
        const date = toDateValue(value);
        this.selectedDate.set(date);
        this.inputValue.set(date ? this.localeService.formatDateForInput(date, this.resolvedLocale()) : '');
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled.set(isDisabled);
    }
    validate(_control) {
        const raw = this.inputValue();
        if (raw.trim() && !this.selectedDate()) {
            return { datepickerParse: { value: raw } };
        }
        const date = this.selectedDate();
        const minDate = this.min();
        if (date && minDate) {
            const minNorm = new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate());
            if (date.getTime() < minNorm.getTime()) {
                return { datepickerMin: { min: minDate, actual: date } };
            }
        }
        return null;
    }
    onManualInput(event) {
        const raw = event.target.value;
        this.inputValue.set(raw);
        const parsed = this.localeService.parseDateFromInput(raw, this.resolvedLocale());
        this.selectedDate.set(parsed);
        this.onChange(parsed);
    }
    onBlur() {
        // Normalize a parsed entry ("3.4.26") to the display format ("03.04.2026").
        const date = this.selectedDate();
        if (date)
            this.inputValue.set(this.localeService.formatDateForInput(date, this.resolvedLocale()));
        this.onTouched();
    }
    toggleDialog() {
        const dialog = this.calendarDialog().nativeElement;
        if (dialog.open) {
            dialog.close();
        }
        else {
            dialog.showModal();
            // Wait one tick for dialog to be visible, then focus the active cell
            setTimeout(() => this.calendarRef().focusActiveCell());
        }
    }
    onDateSelected(date) {
        this.selectedDate.set(date);
        this.inputValue.set(this.localeService.formatDateForInput(date, this.resolvedLocale()));
        this.onChange(date);
        this.calendarDialog().nativeElement.close();
    }
    onDialogClose() {
        this.onTouched();
        this.triggerButton().nativeElement.focus();
    }
    onDialogBackdropClick(event) {
        if (event.target === this.calendarDialog().nativeElement) {
            this.calendarDialog().nativeElement.close();
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Datepicker, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.2.0", version: "21.2.7", type: Datepicker, isStandalone: true, selector: "omm-datepicker", inputs: { min: { classPropertyName: "min", publicName: "min", isSignal: true, isRequired: false, transformFunction: null }, locale: { classPropertyName: "locale", publicName: "locale", isSignal: true, isRequired: false, transformFunction: null }, ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: true, isRequired: false, transformFunction: null }, ariaInvalid: { classPropertyName: "ariaInvalid", publicName: "ariaInvalid", isSignal: true, isRequired: false, transformFunction: null }, ariaDescribedby: { classPropertyName: "ariaDescribedby", publicName: "ariaDescribedby", isSignal: true, isRequired: false, transformFunction: null } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => Datepicker),
                multi: true,
            },
            {
                provide: NG_VALIDATORS,
                useExisting: forwardRef(() => Datepicker),
                multi: true,
            },
        ], viewQueries: [{ propertyName: "calendarDialog", first: true, predicate: ["calendarDialog"], descendants: true, isSignal: true }, { propertyName: "triggerButton", first: true, predicate: ["triggerButton"], descendants: true, isSignal: true }, { propertyName: "calendarRef", first: true, predicate: Calendar, descendants: true, isSignal: true }], ngImport: i0, template: "<input type=\"text\" [placeholder]=\"dateFormatPlaceholder()\"\n    [value]=\"inputValue()\" [disabled]=\"disabled()\" (input)=\"onManualInput($event)\" (blur)=\"onBlur()\"\n    [attr.aria-label]=\"ariaLabel()\" [attr.aria-invalid]=\"inputAriaInvalid()\"\n    [attr.aria-describedby]=\"ariaDescribedby()\"\n    autocomplete=\"off\" />\n\n<button #triggerButton type=\"button\" class=\"icon\" [disabled]=\"disabled()\"\n      [attr.aria-label]=\"selectedDateLabel()\n        ? ('omm.ui.datepicker.change-date' | translate: { date: selectedDateLabel() })\n        : ('omm.ui.datepicker.choose-date' | translate)\"\n      (click)=\"toggleDialog()\">\n    <lucide-icon [img]=\"icon\" aria-hidden=\"true\"></lucide-icon>\n</button>\n\n<dialog\n  #calendarDialog\n  aria-modal=\"true\"\n  class=\"app-datepicker-dialog\"\n  (close)=\"onDialogClose()\"\n  (click)=\"onDialogBackdropClick($event)\"\n>\n  <omm-calendar\n    [selectedDate]=\"selectedDate()\"\n    [initialFocusDate]=\"initialFocusDate()\"\n    [min]=\"min()\"\n    [locale]=\"resolvedLocale()\"\n    (dateSelected)=\"onDateSelected($event)\"\n  />\n</dialog>\n", styles: [":host{display:flex;align-items:center;gap:var(--omm-spacing-s)}:host input{flex:1}\n"], dependencies: [{ kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }, { kind: "component", type: Calendar, selector: "omm-calendar", inputs: ["selectedDate", "initialFocusDate", "min", "locale"], outputs: ["dateSelected", "closeRequested"] }, { kind: "pipe", type: TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Datepicker, decorators: [{
            type: Component,
            args: [{ selector: 'omm-datepicker', imports: [LucideAngularModule, Calendar, TranslatePipe], providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => Datepicker),
                            multi: true,
                        },
                        {
                            provide: NG_VALIDATORS,
                            useExisting: forwardRef(() => Datepicker),
                            multi: true,
                        },
                    ], template: "<input type=\"text\" [placeholder]=\"dateFormatPlaceholder()\"\n    [value]=\"inputValue()\" [disabled]=\"disabled()\" (input)=\"onManualInput($event)\" (blur)=\"onBlur()\"\n    [attr.aria-label]=\"ariaLabel()\" [attr.aria-invalid]=\"inputAriaInvalid()\"\n    [attr.aria-describedby]=\"ariaDescribedby()\"\n    autocomplete=\"off\" />\n\n<button #triggerButton type=\"button\" class=\"icon\" [disabled]=\"disabled()\"\n      [attr.aria-label]=\"selectedDateLabel()\n        ? ('omm.ui.datepicker.change-date' | translate: { date: selectedDateLabel() })\n        : ('omm.ui.datepicker.choose-date' | translate)\"\n      (click)=\"toggleDialog()\">\n    <lucide-icon [img]=\"icon\" aria-hidden=\"true\"></lucide-icon>\n</button>\n\n<dialog\n  #calendarDialog\n  aria-modal=\"true\"\n  class=\"app-datepicker-dialog\"\n  (close)=\"onDialogClose()\"\n  (click)=\"onDialogBackdropClick($event)\"\n>\n  <omm-calendar\n    [selectedDate]=\"selectedDate()\"\n    [initialFocusDate]=\"initialFocusDate()\"\n    [min]=\"min()\"\n    [locale]=\"resolvedLocale()\"\n    (dateSelected)=\"onDateSelected($event)\"\n  />\n</dialog>\n", styles: [":host{display:flex;align-items:center;gap:var(--omm-spacing-s)}:host input{flex:1}\n"] }]
        }], ctorParameters: () => [], propDecorators: { min: [{ type: i0.Input, args: [{ isSignal: true, alias: "min", required: false }] }], locale: [{ type: i0.Input, args: [{ isSignal: true, alias: "locale", required: false }] }], ariaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaLabel", required: false }] }], ariaInvalid: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaInvalid", required: false }] }], ariaDescribedby: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaDescribedby", required: false }] }], calendarDialog: [{ type: i0.ViewChild, args: ['calendarDialog', { isSignal: true }] }], triggerButton: [{ type: i0.ViewChild, args: ['triggerButton', { isSignal: true }] }], calendarRef: [{ type: i0.ViewChild, args: [i0.forwardRef(() => Calendar), { isSignal: true }] }] } });

class FileDrop {
    fileDrop = output();
    /** Overlay text; defaults to the translated "Upload and encrypt file". */
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : /* istanbul ignore next */ []));
    icon = {
        upload: MonitorUp,
    };
    // No stopImmediatePropagation here: it kept every other omm-file-drop's
    // document listener from running.
    onDragEnter(event) {
        if (!carriesFiles(event))
            return;
        event.preventDefault();
        this.active.set(true);
    }
    onDrop(event) {
        this.onFileDrop(event);
        this.active.set(false);
    }
    // Only file drags are taken over: text dragged into an input keeps working.
    onBodyDragOver(event) {
        if (!carriesFiles(event))
            return;
        event.preventDefault();
        event.stopPropagation();
    }
    onBodyDrop(event) {
        if (!carriesFiles(event))
            return;
        event.preventDefault();
    }
    /**
     * The drag ended without crossing the overlay (dropped elsewhere, cancelled,
     * or left the window): hide the overlay. A dragleave whose relatedTarget is
     * null at (or past) the viewport edge leaves the window; the edge check keeps
     * engines that leave relatedTarget empty on every dragleave from hiding it.
     */
    onWindowDragLeave(event) {
        if (event.relatedTarget !== null)
            return;
        const { clientX: x, clientY: y } = event;
        if (x <= 0 || y <= 0 || x >= innerWidth || y >= innerHeight)
            this.active.set(false);
    }
    onDragFinished() {
        this.active.set(false);
    }
    dragLeave(event) {
        this.active.set(false);
    }
    active = signal(false, ...(ngDevMode ? [{ debugName: "active" }] : /* istanbul ignore next */ []));
    onFileDrop(event) {
        event.preventDefault();
        event.stopPropagation();
        const dataTransfer = event.dataTransfer;
        if (dataTransfer) {
            if (dataTransfer?.items) {
                const files = [];
                for (let i = 0; i < dataTransfer.items.length; i++) {
                    if (dataTransfer.items[i].kind === 'file') {
                        const file = dataTransfer.items[i].getAsFile();
                        if (file)
                            files.push(file);
                    }
                }
                dataTransfer.items.clear();
                this.fileDrop.emit(files);
            }
            else {
                const files = dataTransfer.files;
                dataTransfer.clearData();
                this.fileDrop.emit(Array.from(files));
            }
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: FileDrop, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: FileDrop, isStandalone: true, selector: "omm-file-drop", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { fileDrop: "fileDrop" }, host: { listeners: { "document:dragenter": "onDragEnter($event)", "drop": "onDrop($event)", "body:dragover": "onBodyDragOver($event)", "body:drop": "onBodyDrop($event)", "window:dragleave": "onWindowDragLeave($event)", "window:drop": "onDragFinished()", "window:dragend": "onDragFinished()" } }, ngImport: i0, template: "@if(active()){\r\n<div class=\"file-drop\" animate.enter=\"enter\" animate.leave=\"leaving\"\r\n(dragleave)=\"dragLeave($event)\"\r\n    >\r\n\r\n\r\n    <lucide-icon aria-hidden=\"true\" data-size=\"xl\" [img]=\"icon.upload\"></lucide-icon>\r\n    <h3>{{ label() || ('omm.ui.file-drop.label' | translate) }}</h3>\r\n\r\n</div>\r\n}\r\n", styles: [":host .file-drop{position:absolute;inset:0;background-color:color-mix(in srgb,var(--omm-surface) 80%,transparent);z-index:9999;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);align-items:center;display:flex;flex-direction:column;justify-content:center}:host .file-drop>*{pointer-events:none}:host .file-drop h3,:host .file-drop lucide-icon{opacity:0;animation:fade-slide .5s forwards ease-in-out}:host .file-drop h3{animation-delay:.5s}:host .enter{animation:fade .25s}:host .leaving{opacity:0;transition:opacity .25s ease-out}@keyframes fade{0%{opacity:0}to{opacity:1}}@keyframes fade-slide{0%{opacity:0;transform:translateY(1em)}to{opacity:1;transform:translateY(0)}}\n"], dependencies: [{ kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }, { kind: "ngmodule", type: TranslateModule }, { kind: "pipe", type: i1$1.TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: FileDrop, decorators: [{
            type: Component,
            args: [{ selector: 'omm-file-drop', imports: [LucideAngularModule, TranslateModule], template: "@if(active()){\r\n<div class=\"file-drop\" animate.enter=\"enter\" animate.leave=\"leaving\"\r\n(dragleave)=\"dragLeave($event)\"\r\n    >\r\n\r\n\r\n    <lucide-icon aria-hidden=\"true\" data-size=\"xl\" [img]=\"icon.upload\"></lucide-icon>\r\n    <h3>{{ label() || ('omm.ui.file-drop.label' | translate) }}</h3>\r\n\r\n</div>\r\n}\r\n", styles: [":host .file-drop{position:absolute;inset:0;background-color:color-mix(in srgb,var(--omm-surface) 80%,transparent);z-index:9999;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);align-items:center;display:flex;flex-direction:column;justify-content:center}:host .file-drop>*{pointer-events:none}:host .file-drop h3,:host .file-drop lucide-icon{opacity:0;animation:fade-slide .5s forwards ease-in-out}:host .file-drop h3{animation-delay:.5s}:host .enter{animation:fade .25s}:host .leaving{opacity:0;transition:opacity .25s ease-out}@keyframes fade{0%{opacity:0}to{opacity:1}}@keyframes fade-slide{0%{opacity:0;transform:translateY(1em)}to{opacity:1;transform:translateY(0)}}\n"] }]
        }], propDecorators: { fileDrop: [{ type: i0.Output, args: ["fileDrop"] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], onDragEnter: [{
                type: HostListener,
                args: ['document:dragenter', ['$event']]
            }], onDrop: [{
                type: HostListener,
                args: ['drop', ['$event']]
            }], onBodyDragOver: [{
                type: HostListener,
                args: ['body:dragover', ['$event']]
            }], onBodyDrop: [{
                type: HostListener,
                args: ['body:drop', ['$event']]
            }], onWindowDragLeave: [{
                type: HostListener,
                args: ['window:dragleave', ['$event']]
            }], onDragFinished: [{
                type: HostListener,
                args: ['window:drop']
            }, {
                type: HostListener,
                args: ['window:dragend']
            }] } });
function carriesFiles(event) {
    return !!event.dataTransfer?.types?.includes('Files');
}

var _a;
// Declared before DragSelect, whose `contentChildren` query names it: JIT
// compilation (dox's Karma tests) reads that query when DragSelect is defined.
class DragSelectItemDirective {
    #elRef = inject(ElementRef);
    el = this.#elRef.nativeElement;
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: DragSelectItemDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.7", type: DragSelectItemDirective, isStandalone: true, selector: "[yuvDragSelectItem]", ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: DragSelectItemDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[yuvDragSelectItem]',
                }]
        }] });
class DragSelect {
    /** Pointer travel (px) before a press becomes a drag; less is a click. */
    static DRAG_THRESHOLD_PX = 4;
    #selector;
    #selectStartX = 0;
    #selectStartY = 0;
    #pressed = false;
    #selection = [];
    items = contentChildren(DragSelectItemDirective, ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    selectables = input(undefined, ...(ngDevMode ? [{ debugName: "selectables" }] : /* istanbul ignore next */ []));
    #selectables = computed(() => this.selectables() ?? this.items().map((item) => item.el), ...(ngDevMode ? [{ debugName: "#selectables" }] : /* istanbul ignore next */ []));
    yuvDragSelect = input(...(ngDevMode ? [undefined, { debugName: "yuvDragSelect" }] : /* istanbul ignore next */ []));
    /** The press passed the threshold and a drag began (the event that crossed it). */
    dragSelectStart = output();
    dragSelectChange = output();
    dragSelect = output();
    constructor() {
        inject(DestroyRef).onDestroy(() => this.#end());
    }
    onPointerDown(event) {
        if (event.pointerType === 'touch')
            return;
        if (event.button !== 0)
            return; // primary button only
        if (this.yuvDragSelect()?.disabled || event.target.tagName === 'BUTTON')
            return;
        event.preventDefault();
        this.#end();
        this.#selectStartX = event.clientX;
        this.#selectStartY = event.clientY;
        this.#pressed = true;
        this.#selection = [];
        addEventListener('pointermove', this.#resize);
        addEventListener('pointerup', this.#onPointerUp);
        addEventListener('pointercancel', this.#onPointerCancel);
    }
    #startDrag(event) {
        // Fixed + topmost so no positioned/stacked app content can paint over it,
        // and click-through so it never becomes the pointer target itself.
        const div = document.createElement('div');
        div.style.position = 'fixed';
        div.style.zIndex = '2147483647';
        div.style.pointerEvents = 'none';
        div.style.width = '0';
        div.style.height = '0';
        div.style.left = this.#selectStartX + 'px';
        div.style.top = this.#selectStartY + 'px';
        const color = this.yuvDragSelect()?.selectorColor || 'var(--omm-accent)';
        // color-mix, not rgb(from …): relative color syntax rejects a light-dark()
        // origin (as --omm-accent is), which left the rectangle invisible.
        div.style.background = `color-mix(in srgb, ${color} 20%, transparent)`;
        div.style.outline = `1px solid color-mix(in srgb, ${color} 60%, transparent)`;
        div.style.outlineOffset = '-1px';
        div.classList.add('drag-select');
        this.#selector = div;
        document.body.append(this.#selector);
        this.dragSelectStart.emit(event);
    }
    #onPointerUp = () => {
        const dragged = !!this.#selector;
        this.#end();
        if (!dragged)
            return; // a click: leave it to the click handlers
        if (this.#selection.length)
            this.dragSelect.emit(this.#selection);
        // The click that follows a drag (same row, or the container) is not a click.
        const swallow = (e) => e.stopPropagation();
        addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => removeEventListener('click', swallow, { capture: true }));
    };
    #onPointerCancel = () => this.#end();
    /** Stops listening and removes the rectangle; the selection made so far stays. */
    #end() {
        this.#pressed = false;
        removeEventListener('pointermove', this.#resize);
        removeEventListener('pointerup', this.#onPointerUp);
        removeEventListener('pointercancel', this.#onPointerCancel);
        this.#selector?.remove();
        this.#selector = undefined;
    }
    #resize = (event) => {
        if (!this.#pressed)
            return;
        const diffX = event.clientX - this.#selectStartX;
        const diffY = event.clientY - this.#selectStartY;
        if (!this.#selector) {
            if (Math.hypot(diffX, diffY) < _a.DRAG_THRESHOLD_PX)
                return;
            this.#startDrag(event);
        }
        if (!this.#selector)
            return;
        this.#selector.style.left =
            diffX < 0 ? this.#selectStartX + diffX + 'px' : this.#selectStartX + 'px';
        this.#selector.style.top =
            diffY < 0 ? this.#selectStartY + diffY + 'px' : this.#selectStartY + 'px';
        this.#selector.style.height = Math.abs(diffY) + 'px';
        this.#selector.style.width = Math.abs(diffX) + 'px';
        this.#checkSelected();
    };
    #checkSelected = () => {
        if (!this.#selector)
            return;
        const select = this.#selector.getBoundingClientRect();
        const { x, y, height, width } = select;
        if (!height || !width)
            return;
        const currSelectionLength = this.#selection.length;
        this.#selectables().forEach((selectable, idx) => {
            const r1 = { x, y, height, width };
            const r2 = selectable.getBoundingClientRect();
            this.#selection = this.#selection.filter((s) => s !== idx);
            if (this.#checkRectIntersection(r1, r2)) {
                this.#selection.push(idx);
            }
        });
        if (currSelectionLength !== this.#selection.length) {
            this.dragSelectChange.emit(this.#selection);
        }
    };
    #checkRectIntersection = (r1, r2) => {
        return !(r1.x + r1.width < r2.x ||
            r2.x + r2.width < r1.x ||
            r1.y + r1.height < r2.y ||
            r2.y + r2.height < r1.y);
    };
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: DragSelect, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.2.0", version: "21.2.7", type: DragSelect, isStandalone: true, selector: "[ommDragSelect]", inputs: { selectables: { classPropertyName: "selectables", publicName: "selectables", isSignal: true, isRequired: false, transformFunction: null }, yuvDragSelect: { classPropertyName: "yuvDragSelect", publicName: "yuvDragSelect", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { dragSelectStart: "dragSelectStart", dragSelectChange: "dragSelectChange", dragSelect: "dragSelect" }, host: { listeners: { "pointerdown": "onPointerDown($event)" } }, queries: [{ propertyName: "items", predicate: DragSelectItemDirective, isSignal: true }], ngImport: i0 });
}
_a = DragSelect;
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: DragSelect, decorators: [{
            type: Directive,
            args: [{
                    selector: '[ommDragSelect]',
                    host: {
                        '(pointerdown)': 'onPointerDown($event)',
                    },
                }]
        }], ctorParameters: () => [], propDecorators: { items: [{ type: i0.ContentChildren, args: [i0.forwardRef(() => DragSelectItemDirective), { isSignal: true }] }], selectables: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectables", required: false }] }], yuvDragSelect: [{ type: i0.Input, args: [{ isSignal: true, alias: "yuvDragSelect", required: false }] }], dragSelectStart: [{ type: i0.Output, args: ["dragSelectStart"] }], dragSelectChange: [{ type: i0.Output, args: ["dragSelectChange"] }], dragSelect: [{ type: i0.Output, args: ["dragSelect"] }] } });

class ListItem {
    value = input.required({ ...(ngDevMode ? { debugName: "value" } : /* istanbul ignore next */ {}), alias: 'ommListItem' });
    disabledInput = input(false, { ...(ngDevMode ? { debugName: "disabledInput" } : /* istanbul ignore next */ {}), transform: booleanAttribute, alias: 'disabled' });
    get disabled() {
        return this.disabledInput();
    }
    /**
     * When false, the row cannot be selected: clicks/keyboard "activate" it
     * (e.g. navigate) instead of toggling selection, and drag-select / long-press
     * selection skip it. Still focusable for keyboard navigation.
     */
    selectable = input(true, { ...(ngDevMode ? { debugName: "selectable" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    list = inject(forwardRef(() => List));
    el = inject(ElementRef).nativeElement;
    index = computed(() => this.list.items().indexOf(this), ...(ngDevMode ? [{ debugName: "index" }] : /* istanbul ignore next */ []));
    isActive = computed(() => this.list.activeIndex() === this.index(), ...(ngDevMode ? [{ debugName: "isActive" }] : /* istanbul ignore next */ []));
    isSelected = computed(() => this.list.isItemSelected(this), ...(ngDevMode ? [{ debugName: "isSelected" }] : /* istanbul ignore next */ []));
    #originalTabindex = new WeakMap();
    static LONG_PRESS_MS = 500;
    static MOVE_TOLERANCE_PX = 10;
    #longPressTimer = null;
    #pressStartX = 0;
    #pressStartY = 0;
    #suppressNextClick = false;
    #focusablesEffect = effect(() => {
        const active = this.isActive();
        const focusables = this.el.querySelectorAll('a[href], button, input, select, textarea, [tabindex]');
        focusables.forEach((el) => {
            if (el === this.el)
                return;
            if (!this.#originalTabindex.has(el)) {
                this.#originalTabindex.set(el, el.getAttribute('tabindex'));
            }
            if (active) {
                const orig = this.#originalTabindex.get(el);
                if (orig === null)
                    el.removeAttribute('tabindex');
                else
                    el.setAttribute('tabindex', orig);
            }
            else {
                el.setAttribute('tabindex', '-1');
            }
        });
    }, ...(ngDevMode ? [{ debugName: "#focusablesEffect" }] : /* istanbul ignore next */ []));
    focus() {
        this.el.focus();
    }
    getLabel() {
        return this.el.textContent?.trim() ?? '';
    }
    onClick(event) {
        const target = event.target;
        if (target !== this.el &&
            target.closest('button, a, input, select, textarea, [role="button"]')) {
            return;
        }
        if (this.disabled)
            return;
        if (this.#suppressNextClick) {
            this.#suppressNextClick = false;
            return;
        }
        if (!this.selectable()) {
            // Non-selectable rows (e.g. folders) navigate on click rather than select.
            this.list.handleItemActivate(this.index());
            return;
        }
        if (this.list.isTouch() && !this.list.selectionMode()) {
            // On touch, a plain tap opens the viewer without selecting; selection mode
            // is only entered via long-press (see onPointerDown).
            this.list.handleItemActivate(this.index());
            return;
        }
        this.list.handleItemClick(this.index(), event);
    }
    onDblClick(event) {
        const target = event.target;
        if (target !== this.el &&
            target.closest('button, a, input, select, textarea, [role="button"]')) {
            return;
        }
        if (this.disabled)
            return;
        if (this.list.isTouch())
            return;
        if (this.list.selectionMode())
            return;
        // The click already activated the item; don't open it twice.
        if (this.list.activateOnClick() || !this.selectable())
            return;
        this.list.handleItemActivate(this.index());
    }
    onFocus() {
        if (this.list.activeIndex() !== this.index()) {
            this.list.setActiveIndex(this.index());
        }
    }
    onPointerDown(event) {
        if (event.pointerType !== 'touch')
            return;
        if (!this.list.multi() || !this.list.isTouch())
            return;
        if (this.disabled)
            return;
        if (!this.selectable())
            return;
        if (this.list.selectionMode())
            return;
        const target = event.target;
        if (target !== this.el &&
            target.closest('button, a, input, select, textarea, [role="button"]')) {
            return;
        }
        this.#pressStartX = event.clientX;
        this.#pressStartY = event.clientY;
        this.#clearLongPressTimer();
        const index = this.index();
        this.#longPressTimer = setTimeout(() => {
            this.#longPressTimer = null;
            this.#suppressNextClick = true;
            this.list.enterSelectionMode(index);
        }, ListItem.LONG_PRESS_MS);
    }
    onPointerMove(event) {
        if (this.#longPressTimer === null)
            return;
        const dx = event.clientX - this.#pressStartX;
        const dy = event.clientY - this.#pressStartY;
        if (Math.hypot(dx, dy) > ListItem.MOVE_TOLERANCE_PX) {
            this.#clearLongPressTimer();
        }
    }
    onPointerEnd() {
        this.#clearLongPressTimer();
    }
    #clearLongPressTimer() {
        if (this.#longPressTimer !== null) {
            clearTimeout(this.#longPressTimer);
            this.#longPressTimer = null;
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ListItem, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.7", type: ListItem, isStandalone: true, selector: "[ommListItem]", inputs: { value: { classPropertyName: "value", publicName: "ommListItem", isSignal: true, isRequired: true, transformFunction: null }, disabledInput: { classPropertyName: "disabledInput", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, selectable: { classPropertyName: "selectable", publicName: "selectable", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "option" }, listeners: { "click": "onClick($event)", "dblclick": "onDblClick($event)", "focus": "onFocus()", "pointerdown": "onPointerDown($event)", "pointermove": "onPointerMove($event)", "pointerup": "onPointerEnd()", "pointercancel": "onPointerEnd()", "pointerleave": "onPointerEnd()" }, properties: { "attr.tabindex": "isActive() ? 0 : -1", "attr.aria-selected": "list.multi() ? isSelected() : null", "attr.aria-disabled": "disabled || null", "attr.data-active": "isActive() || null", "attr.data-selected": "isSelected() || null", "attr.data-selection-mode": "list.selectionMode() || null", "attr.data-list-has-selection": "list.selection().size > 0 || null", "attr.data-selectable": "selectable() ? null : \"false\"" } }, exportAs: ["ommListItem"], hostDirectives: [{ directive: DragSelectItemDirective }], ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ListItem, decorators: [{
            type: Directive,
            args: [{
                    selector: '[ommListItem]',
                    exportAs: 'ommListItem',
                    hostDirectives: [DragSelectItemDirective],
                    host: {
                        role: 'option',
                        '[attr.tabindex]': 'isActive() ? 0 : -1',
                        '[attr.aria-selected]': 'list.multi() ? isSelected() : null',
                        '[attr.aria-disabled]': 'disabled || null',
                        '[attr.data-active]': 'isActive() || null',
                        '[attr.data-selected]': 'isSelected() || null',
                        '[attr.data-selection-mode]': 'list.selectionMode() || null',
                        '[attr.data-list-has-selection]': 'list.selection().size > 0 || null',
                        '[attr.data-selectable]': 'selectable() ? null : "false"',
                        '(click)': 'onClick($event)',
                        '(dblclick)': 'onDblClick($event)',
                        '(focus)': 'onFocus()',
                        '(pointerdown)': 'onPointerDown($event)',
                        '(pointermove)': 'onPointerMove($event)',
                        '(pointerup)': 'onPointerEnd()',
                        '(pointercancel)': 'onPointerEnd()',
                        '(pointerleave)': 'onPointerEnd()',
                    },
                }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "ommListItem", required: true }] }], disabledInput: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], selectable: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectable", required: false }] }] } });

const PHONE_QUERY = '(max-width: 599px)';
const TABLET_QUERY = '(min-width: 600px) and (max-width: 1199px)';
const DESKTOP_QUERY = '(min-width: 1200px)';
const TOUCH_QUERY = '(pointer: coarse)';
const VIRTUAL_KEYBOARD_THRESHOLD_PX = 150;
const TEXT_INPUT_TYPES = new Set([
    'text', 'email', 'password', 'search', 'tel', 'url', 'number',
]);
function isTextLikeFocusTarget(target) {
    if (!(target instanceof Element))
        return false;
    if (target instanceof HTMLTextAreaElement)
        return true;
    if (target instanceof HTMLInputElement)
        return TEXT_INPUT_TYPES.has(target.type);
    if (target instanceof HTMLElement) {
        if (target.isContentEditable)
            return true;
        const attr = target.getAttribute('contenteditable');
        if (attr === '' || attr === 'true' || attr === 'plaintext-only')
            return true;
    }
    return false;
}
class EnvironmentService {
    breakpoint = signal('desktop', ...(ngDevMode ? [{ debugName: "breakpoint" }] : /* istanbul ignore next */ []));
    isTouch = signal(false, ...(ngDevMode ? [{ debugName: "isTouch" }] : /* istanbul ignore next */ []));
    virtualKeyboardVisible = signal(false, ...(ngDevMode ? [{ debugName: "virtualKeyboardVisible" }] : /* istanbul ignore next */ []));
    #queries = [];
    #touchQuery = null;
    #initialized = false;
    #hasTextFocus = false;
    #viewportShrunk = false;
    init() {
        if (this.#initialized)
            return;
        this.#initialized = true;
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function')
            return;
        const phone = window.matchMedia(PHONE_QUERY);
        const tablet = window.matchMedia(TABLET_QUERY);
        const desktop = window.matchMedia(DESKTOP_QUERY);
        this.#queries = [phone, tablet, desktop];
        const updateBreakpoint = () => {
            if (phone.matches)
                this.breakpoint.set('phone');
            else if (tablet.matches)
                this.breakpoint.set('tablet');
            else
                this.breakpoint.set('desktop');
        };
        for (const q of this.#queries)
            q.addEventListener('change', updateBreakpoint);
        updateBreakpoint();
        this.#touchQuery = window.matchMedia(TOUCH_QUERY);
        const updateTouch = () => this.isTouch.set(this.#touchQuery.matches);
        this.#touchQuery.addEventListener('change', updateTouch);
        updateTouch();
        const recomputeKeyboard = () => {
            this.virtualKeyboardVisible.set(this.#hasTextFocus && this.#viewportShrunk);
        };
        document.addEventListener('focusin', (e) => {
            this.#hasTextFocus = isTextLikeFocusTarget(e.target);
            recomputeKeyboard();
        });
        document.addEventListener('focusout', () => {
            queueMicrotask(() => {
                this.#hasTextFocus = isTextLikeFocusTarget(document.activeElement);
                recomputeKeyboard();
            });
        });
        const vv = window.visualViewport;
        if (vv) {
            const onViewport = () => {
                this.#viewportShrunk =
                    window.innerHeight - vv.height > VIRTUAL_KEYBOARD_THRESHOLD_PX;
                recomputeKeyboard();
            };
            vv.addEventListener('resize', onViewport);
            vv.addEventListener('scroll', onViewport);
            onViewport();
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: EnvironmentService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: EnvironmentService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: EnvironmentService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class List {
    #dRef = inject(DestroyRef);
    #env = inject(EnvironmentService);
    #injector = inject(Injector);
    multi = input(false, { ...(ngDevMode ? { debugName: "multi" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    /**
     * When true, a plain click (no modifier, not in selection mode) activates the
     * item instead of replacing the selection. Modifier-click, shift-range,
     * drag-select and long-press still select as usual. Lets a multi-select list
     * keep "click to open" semantics (e.g. a photo grid). Default false.
     */
    activateOnClick = input(false, { ...(ngDevMode ? { debugName: "activateOnClick" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    /**
     * Keeps rows selected across re-creation. By default the selection follows
     * row instances, so a row that the `@for` re-creates (because its `track`
     * expression changed, e.g. an id plus an updated-at stamp) drops out of the
     * selection. With a key, a new row whose value has the key of a selected
     * row that went away takes its place. Example: `[selectionKey]="byId"` with
     * `byId = (item: Photo) => item.id`.
     */
    selectionKey = input(null, ...(ngDevMode ? [{ debugName: "selectionKey" }] : /* istanbul ignore next */ []));
    itemActivate = output();
    selectionChange = output();
    selectionModeChange = output();
    isTouch = this.#env.isTouch;
    items = contentChildren(ListItem, ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    selectableEls = computed(() => this.items().map((i) => i.el), ...(ngDevMode ? [{ debugName: "selectableEls" }] : /* istanbul ignore next */ []));
    activeIndex = signal(0, ...(ngDevMode ? [{ debugName: "activeIndex" }] : /* istanbul ignore next */ []));
    /**
     * Selected rows, keyed by row (the `ListItem` instance), not by position: an
     * `@for` with a `track` keeps a row's instance while it stays in the list, so
     * the selection follows its rows when rows before them come or go.
     */
    #selected = signal(new Set(), ...(ngDevMode ? [{ debugName: "#selected" }] : /* istanbul ignore next */ []));
    /** Positions of the selected rows in the current `items()`. */
    selection = computed(() => {
        const selected = this.#selected();
        const indices = new Set();
        this.items().forEach((item, i) => {
            if (selected.has(item))
                indices.add(i);
        });
        return indices;
    }, ...(ngDevMode ? [{ debugName: "selection" }] : /* istanbul ignore next */ []));
    selectionMode = signal(false, ...(ngDevMode ? [{ debugName: "selectionMode" }] : /* istanbul ignore next */ []));
    /** Row under the pointer, or -1. Drives the hover highlight. */
    highlightIndex = signal(-1, ...(ngDevMode ? [{ debugName: "highlightIndex" }] : /* istanbul ignore next */ []));
    container = viewChild.required('container');
    highlight = viewChild.required('highlight');
    /** Row a shift-range starts from. */
    #anchor = null;
    /** Selection when the current drag began (kept by a Ctrl/Meta drag), or null. */
    #dragBase = null;
    keyManager;
    #keyManagerSubscription;
    #prevItems = [];
    get #anchorIndex() {
        return this.#anchor ? this.items().indexOf(this.#anchor) : -1;
    }
    #autoExitSelectionModeEffect = effect(() => {
        if (this.selectionMode() && this.selection().size === 0) {
            untracked(() => {
                this.selectionMode.set(false);
                this.selectionModeChange.emit(false);
            });
        }
    }, ...(ngDevMode ? [{ debugName: "#autoExitSelectionModeEffect" }] : /* istanbul ignore next */ []));
    #itemsEffect = effect(() => {
        const items = this.items();
        if (this.#keyManagerSubscription)
            this.#keyManagerSubscription.unsubscribe();
        if (this.keyManager)
            this.keyManager.destroy();
        this.keyManager = new FocusKeyManager(items).withWrap().withHomeAndEnd().withTypeAhead();
        untracked(() => {
            // Keep the active row if it is still there, else take the row now at its
            // place, so one row always stays tabbable. updateActiveItem, not
            // setActiveItem: that one focuses the row, which would pull focus into the
            // list on every change of its rows (e.g. while typing in a filter field).
            const prevActive = this.#prevItems[this.activeIndex()];
            let active = prevActive ? items.indexOf(prevActive) : -1;
            if (active < 0)
                active = Math.min(this.activeIndex(), items.length - 1);
            active = Math.max(active, 0);
            this.activeIndex.set(active);
            if (items.length)
                this.keyManager.updateActiveItem(active);
            this.#prevItems = items;
            this.#reconcileSelection(items);
            // Rows moved or went away: the highlight's place is stale.
            this.hideHighlight();
        });
        this.#keyManagerSubscription = this.keyManager.change
            .pipe(takeUntilDestroyed(this.#dRef))
            .subscribe((index) => {
            if (index != null)
                this.activeIndex.set(index);
        });
    }, ...(ngDevMode ? [{ debugName: "#itemsEffect" }] : /* istanbul ignore next */ []));
    isSelected(index) {
        const item = this.items()[index];
        return !!item && this.#selected().has(item);
    }
    /** Whether this row is selected. */
    isItemSelected(item) {
        return this.#selected().has(item);
    }
    /**
     * Makes a row the active (tabbable) one without focusing it, and moves the
     * key manager along, so arrow keys continue from there.
     */
    setActiveIndex(index) {
        if (index < 0 || index >= this.items().length)
            return;
        this.activeIndex.set(index);
        if (this.keyManager && this.keyManager.activeItemIndex !== index) {
            this.keyManager.updateActiveItem(index);
        }
    }
    #setSelection(indices) {
        const items = this.items();
        const next = new Set();
        for (const i of indices)
            if (items[i])
                next.add(items[i]);
        this.#selected.set(next);
    }
    /**
     * Rows went away: drop them from the selection and tell the consumer. With a
     * {@link selectionKey}, a re-created row with a selected row's key replaces it.
     */
    #reconcileSelection(items) {
        const keyOf = this.selectionKey();
        const present = new Set(items);
        const anchorGone = !!this.#anchor && !present.has(this.#anchor);
        const selected = this.#selected();
        const gone = [...selected].filter((item) => !present.has(item));
        if (!gone.length && !anchorGone)
            return;
        const kept = new Set([...selected].filter((item) => present.has(item)));
        if (!keyOf) {
            if (anchorGone)
                this.#anchor = null;
            if (!gone.length)
                return;
            this.#selected.set(kept);
            this.#emitSelection();
            return;
        }
        // Rows that went away still know their values; their keys are read now.
        // New rows get their `value` input later in this render, so they are
        // matched once it is done.
        const keyOfRow = (row) => {
            const value = row.value();
            return value === undefined ? undefined : keyOf(value);
        };
        const goneKeys = gone.map(keyOfRow);
        const anchorKey = anchorGone ? keyOfRow(this.#anchor) : undefined;
        this.#selected.set(kept);
        if (anchorGone)
            this.#anchor = null;
        afterNextRender(() => {
            const byKey = new Map();
            for (const row of this.items()) {
                const key = keyOfRow(row);
                if (key !== undefined && !byKey.has(key))
                    byKey.set(key, row);
            }
            const next = new Set(this.#selected());
            let lost = 0;
            for (const key of goneKeys) {
                const swap = key === undefined ? undefined : byKey.get(key);
                if (swap)
                    next.add(swap);
                else
                    lost++;
            }
            if (anchorKey !== undefined)
                this.#anchor = byKey.get(anchorKey) ?? null;
            this.#selected.set(next);
            // A row swapped for its re-created twin changes nothing the consumer
            // sees; only a row that is really gone does.
            if (lost)
                this.#emitSelection();
        }, { injector: this.#injector });
    }
    #isSelectable(index) {
        return this.items()[index]?.selectable() ?? true;
    }
    onKeyDown(event) {
        const items = this.items();
        if (!items.length)
            return;
        // Don't hijack typing inside a row's own input (e.g. inline rename).
        const target = event.target;
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')
            return;
        if (event.key === ' ' || event.key === 'Spacebar') {
            const index = this.activeIndex();
            if (!this.#isSelectable(index)) {
                // Non-selectable rows (e.g. folders) activate instead of toggling.
                event.preventDefault();
                this.handleItemActivate(index);
                return;
            }
            if (this.multi()) {
                event.preventDefault();
                this.#toggleAt(index);
            }
            return;
        }
        if (event.key === 'Enter') {
            event.preventDefault();
            const value = items[this.activeIndex()]?.value();
            if (value !== undefined)
                this.itemActivate.emit(value);
            return;
        }
        this.keyManager.onKeydown(event);
    }
    handleItemClick(index, event) {
        const items = this.items();
        const value = items[index]?.value();
        if (value === undefined)
            return;
        if (!this.#isSelectable(index)) {
            this.handleItemActivate(index);
            return;
        }
        if (!this.multi()) {
            this.#setSelection([index]);
            this.setActiveIndex(index);
            this.#emitSelection();
            return;
        }
        if (this.selectionMode()) {
            this.#toggleAt(index);
            this.setActiveIndex(index);
            return;
        }
        if (event.shiftKey && this.#anchorIndex >= 0) {
            const [a, b] = [this.#anchorIndex, index].sort((x, y) => x - y);
            const next = new Set();
            for (let i = a; i <= b; i++)
                if (this.#isSelectable(i))
                    next.add(i);
            this.#setSelection(next);
        }
        else if (event.ctrlKey || event.metaKey) {
            const next = new Set(this.selection());
            if (next.has(index))
                next.delete(index);
            else
                next.add(index);
            this.#setSelection(next);
            this.#anchor = this.items()[index] ?? null;
        }
        else if (this.activateOnClick()) {
            // Plain click opens the item rather than replacing the selection.
            this.handleItemActivate(index);
            return;
        }
        else {
            this.#setSelection([index]);
            this.#anchor = this.items()[index] ?? null;
        }
        this.setActiveIndex(index);
        this.#emitSelection();
    }
    /**
     * Click on a row's `ommListItemToggle`: toggles the row, or with shift adds
     * the range from the anchor. Leaves the rest of the selection untouched.
     */
    handleToggleClick(index, event) {
        if (!this.multi() || !this.#isSelectable(index))
            return;
        if (event.shiftKey && this.#anchorIndex >= 0) {
            const [a, b] = [this.#anchorIndex, index].sort((x, y) => x - y);
            const next = new Set(this.selection());
            for (let i = a; i <= b; i++)
                if (this.#isSelectable(i))
                    next.add(i);
            this.#setSelection(next);
            this.#emitSelection();
        }
        else {
            this.#toggleAt(index);
        }
        this.setActiveIndex(index);
    }
    handleItemActivate(index) {
        const value = this.items()[index]?.value();
        if (value === undefined)
            return;
        this.itemActivate.emit(value);
    }
    selectItem(index) {
        const items = this.items();
        if (index < 0 || index >= items.length)
            return;
        this.#setSelection([index]);
        this.setActiveIndex(index);
        this.#anchor = this.items()[index] ?? null;
        this.#emitSelection();
    }
    clearSelection() {
        if (this.selection().size === 0)
            return;
        this.#selected.set(new Set());
        this.#anchor = null;
        this.#emitSelection();
    }
    enterSelectionMode(index) {
        if (!this.multi())
            return;
        const items = this.items();
        if (index < 0 || index >= items.length)
            return;
        if (!this.#isSelectable(index))
            return;
        const value = items[index].value();
        if (value === undefined)
            return;
        const wasOn = this.selectionMode();
        this.#setSelection([index]);
        this.setActiveIndex(index);
        this.#anchor = this.items()[index] ?? null;
        if (!wasOn) {
            this.selectionMode.set(true);
            this.selectionModeChange.emit(true);
        }
        this.#emitSelection();
    }
    exitSelectionMode() {
        const wasOn = this.selectionMode();
        const hadSelection = this.selection().size > 0;
        if (hadSelection) {
            this.#selected.set(new Set());
            this.#anchor = null;
            this.#emitSelection();
        }
        if (wasOn) {
            this.selectionMode.set(false);
            this.selectionModeChange.emit(false);
        }
    }
    /** A drag passed the threshold: with Ctrl/Meta held it adds to the selection. */
    onDragSelectStart(event) {
        this.#dragBase = event.ctrlKey || event.metaKey ? new Set(this.#selected()) : null;
    }
    onDragSelectChange(indices) {
        if (!this.multi())
            return;
        const items = this.items();
        const next = new Set(this.#dragBase ?? []);
        for (const i of indices)
            if (items[i] && this.#isSelectable(i))
                next.add(items[i]);
        this.#selected.set(next);
        this.#emitSelection();
    }
    /**
     * Pointer moved onto something inside the list: move the hover highlight to
     * the row it belongs to. Its edges transition on different springs depending
     * on the direction (list.scss), which makes it stretch between rows, as in
     * omm-select. Touch has no hover, so it is left out.
     */
    onPointerOver(event) {
        if (event.pointerType === 'touch' || this.isTouch())
            return;
        const index = this.#rowIndexOf(event.target);
        if (index < 0 || this.items()[index].disabled) {
            this.hideHighlight();
            return;
        }
        this.highlightByKeyboard.set(false);
        this.#moveHighlightTo(index);
    }
    /**
     * A row got keyboard focus (arrows, Home/End, type-ahead, Tab): the highlight
     * travels there too. Focus from a click isn't :focus-visible, so the pointer
     * keeps the say for mouse users.
     */
    onFocusIn(event) {
        const target = event.target;
        if (!this.#isFocusVisible(target))
            return;
        const index = this.#rowIndexOf(target);
        if (index < 0 || this.items()[index].el !== target)
            return;
        this.highlightByKeyboard.set(true);
        this.#moveHighlightTo(index);
    }
    /** Focus left the list: drop a keyboard highlight, but not one under the pointer. */
    onFocusOut(event) {
        const next = event.relatedTarget;
        if (next && this.container().nativeElement.contains(next))
            return;
        if (this.highlightByKeyboard())
            this.hideHighlight();
    }
    hideHighlight() {
        this.highlightIndex.set(-1);
    }
    /** Whether the keyboard (not the pointer) put the highlight where it is. */
    highlightByKeyboard = signal(false, ...(ngDevMode ? [{ debugName: "highlightByKeyboard" }] : /* istanbul ignore next */ []));
    #rowIndexOf(target) {
        const row = target?.closest?.('[role="option"]');
        return row ? this.items().findIndex((i) => i.el === row) : -1;
    }
    #isFocusVisible(el) {
        try {
            return el.matches(':focus-visible');
        }
        catch {
            return false; // engines without :focus-visible
        }
    }
    #moveHighlightTo(index) {
        if (index === this.highlightIndex())
            return;
        this.#placeHighlight(index);
        this.highlightIndex.set(index);
    }
    #placeHighlight(index) {
        const el = this.items()[index]?.el;
        const hl = this.highlight().nativeElement;
        const container = this.container().nativeElement;
        if (!el)
            return;
        // Row box in the container's content coordinates, so it scrolls along.
        const c = container.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        const top = r.top - c.top - container.clientTop + container.scrollTop;
        const left = r.left - c.left - container.clientLeft + container.scrollLeft;
        // Coming in from outside the list it appears in place; between rows it travels.
        const instant = this.highlightIndex() < 0;
        const prevTop = parseFloat(hl.style.getPropertyValue('--hl-top')) || 0;
        const prevLeft = parseFloat(hl.style.getPropertyValue('--hl-left')) || 0;
        hl.dataset['dirY'] = top >= prevTop ? 'down' : 'up';
        hl.dataset['dirX'] = left >= prevLeft ? 'right' : 'left';
        if (instant)
            hl.classList.add('list-highlight--instant');
        hl.style.setProperty('--hl-top', `${top}px`);
        hl.style.setProperty('--hl-bottom', `${top + r.height}px`);
        hl.style.setProperty('--hl-left', `${left}px`);
        hl.style.setProperty('--hl-right', `${left + r.width}px`);
        // Never reach past the content: the springs overshoot, and anything beyond
        // would briefly add scrollbars (list.scss). scrollHeight/Width already
        // cover every row, and the clamped highlight can't grow them.
        hl.style.setProperty('--hl-max-bottom', `${container.scrollHeight}px`);
        hl.style.setProperty('--hl-max-right', `${container.scrollWidth}px`);
        if (instant) {
            hl.getBoundingClientRect(); // apply the new place before transitions come back
            hl.classList.remove('list-highlight--instant');
        }
    }
    #toggleAt(index) {
        const next = new Set(this.selection());
        if (next.has(index))
            next.delete(index);
        else
            next.add(index);
        this.#setSelection(next);
        this.#anchor = this.items()[index] ?? null;
        this.#emitSelection();
    }
    #emitSelection() {
        this.selectionChange.emit([...this.#selected()].map((item) => item.value()).filter((v) => v !== undefined));
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: List, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.2.0", version: "21.2.7", type: List, isStandalone: true, selector: "omm-list", inputs: { multi: { classPropertyName: "multi", publicName: "multi", isSignal: true, isRequired: false, transformFunction: null }, activateOnClick: { classPropertyName: "activateOnClick", publicName: "activateOnClick", isSignal: true, isRequired: false, transformFunction: null }, selectionKey: { classPropertyName: "selectionKey", publicName: "selectionKey", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { itemActivate: "itemActivate", selectionChange: "selectionChange", selectionModeChange: "selectionModeChange" }, host: { attributes: { "role": "listbox", "aria-orientation": "vertical" }, listeners: { "keydown": "onKeyDown($event)" }, properties: { "attr.aria-multiselectable": "multi() || null" } }, queries: [{ propertyName: "items", predicate: ListItem, isSignal: true }], viewQueries: [{ propertyName: "container", first: true, predicate: ["container"], descendants: true, isSignal: true }, { propertyName: "highlight", first: true, predicate: ["highlight"], descendants: true, isSignal: true }], ngImport: i0, template: "<div class=\"container\"\r\n     #container\r\n     [class.container--kb-highlight]=\"highlightByKeyboard() && highlightIndex() >= 0\"\r\n     ommDragSelect\r\n     [selectables]=\"selectableEls()\"\r\n     [yuvDragSelect]=\"{ disabled: !multi() || isTouch() }\"\r\n     (dragSelectStart)=\"onDragSelectStart($event)\"\r\n     (dragSelectChange)=\"onDragSelectChange($event)\"\r\n     (pointerover)=\"onPointerOver($event)\"\r\n     (pointerleave)=\"hideHighlight()\"\r\n     (focusin)=\"onFocusIn($event)\"\r\n     (focusout)=\"onFocusOut($event)\">\r\n    <!-- Hover background shared by all rows: it stretches from row to row (see list.scss). -->\r\n    <div #highlight class=\"list-highlight\" [class.list-highlight--visible]=\"highlightIndex() >= 0\"\r\n         aria-hidden=\"true\"></div>\r\n    <ng-content></ng-content>\r\n</div>\r\n", styles: ["@property --hl-top{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-bottom{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-left{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-right{syntax: \"<length>\"; inherits: false; initial-value: 0px;}:host{--bottom-offset: 0;--omm-list-highlight-corner: 0;--list-fade: var(--omm-spring-400-34);--list-lead: var(--omm-spring-620-36);--list-trail: var(--omm-spring-200-20);--_inset-block: var(--omm-list-highlight-inset-block, var(--omm-list-highlight-inset, 0px));--_inset-inline: var(--omm-list-highlight-inset-inline, var(--omm-list-highlight-inset, 0px));display:block}@media(prefers-reduced-motion:reduce){:host{--list-lead: .12s ease-out;--list-trail: .12s ease-out}}:host .container{position:relative;margin:0;padding:0;overflow-y:auto;max-height:100%;min-height:100%;padding-block-end:var(--bottom-offset);box-sizing:border-box}:host .list-highlight{--_top: max(0px, var(--hl-top));--_left: max(0px, var(--hl-left));position:absolute;top:calc(var(--_top) + var(--_inset-block));left:calc(var(--_left) + var(--_inset-inline));height:max(0px,min(var(--hl-bottom),var(--hl-max-bottom, 1000000px)) - var(--_top) - 2 * var(--_inset-block));width:max(0px,min(var(--hl-right),var(--hl-max-right, 1000000px)) - var(--_left) - 2 * var(--_inset-inline));border-radius:var(--omm-list-highlight-corner);background-color:var(--omm-active-background);display:none;opacity:0;pointer-events:none;--t-top: var(--list-trail);--t-bottom: var(--list-lead);--t-left: var(--list-trail);--t-right: var(--list-lead);transition:opacity var(--list-fade),display var(--list-fade) allow-discrete,--hl-top var(--t-top),--hl-bottom var(--t-bottom),--hl-left var(--t-left),--hl-right var(--t-right)}:host .list-highlight[data-dir-y=up]{--t-top: var(--list-lead);--t-bottom: var(--list-trail)}:host .list-highlight[data-dir-x=left]{--t-left: var(--list-lead);--t-right: var(--list-trail)}:host .list-highlight.list-highlight--visible{display:block;opacity:1}@starting-style{:host .list-highlight.list-highlight--visible{opacity:0}}:host .list-highlight.list-highlight--instant{transition:opacity var(--list-fade),display var(--list-fade) allow-discrete}:host .container:not(.container--kb-highlight) ::ng-deep [role=option]:focus-visible{outline:1.5px solid color-mix(in srgb,var(--omm-accent) 55%,transparent);outline-offset:-1.5px;border-radius:var(--omm-list-highlight-corner)}:host ::ng-deep [role=option]{--indicator-size: 3px;--indicator-inset: 2px;--indicator-color: var(--omm-accent);--omm-list-checkbox-size: 18px;--omm-list-checkbox-gap: 12px;display:flex;cursor:pointer;position:relative;isolation:isolate;outline:0;transition:padding-inline-end .15s ease-in-out;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}:host ::ng-deep [role=option]:before{content:\"\";position:absolute;inset-block:var(--_inset-block);inset-inline:var(--_inset-inline);z-index:-1;border-radius:var(--omm-list-highlight-corner);background-color:transparent;pointer-events:none;transition:background-color .2s ease-in-out}:host ::ng-deep [role=option][aria-selected=true],:host ::ng-deep [role=option][data-selected=true]{color:var(--omm-accent)}:host ::ng-deep [role=option][aria-selected=true]:before,:host ::ng-deep [role=option][data-selected=true]:before{background-color:var(--omm-selected-background)}:host ::ng-deep [role=option][data-selection-mode=true]:not([data-selectable=false]){padding-inline-end:calc(var(--omm-list-checkbox-size) + var(--omm-list-checkbox-gap) * 2)}:host ::ng-deep [role=option][data-selection-mode=true]:not([data-selectable=false]):after{content:\"\";position:absolute;inset-inline-end:var(--omm-list-checkbox-gap);top:50%;width:var(--omm-list-checkbox-size);height:var(--omm-list-checkbox-size);margin-top:calc(var(--omm-list-checkbox-size) / -2);border:1.5px solid currentColor;border-radius:4px;opacity:.6;box-sizing:border-box;transition:background-color .12s ease-in-out,opacity .12s ease-in-out}:host ::ng-deep [role=option][data-selection-mode=true][data-selected=true]:after{background-color:var(--omm-accent);border-color:var(--omm-accent);opacity:1;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.5l2.5 2.5 5-5' stroke='white' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:center;background-size:70% 70%}:host ::ng-deep [role=option][data-selection-mode=true]:has(.omm-list-item-toggle){padding-inline-end:0}:host ::ng-deep [role=option][data-selection-mode=true]:has(.omm-list-item-toggle):after{display:none}:host ::ng-deep .omm-list-item-toggle{--omm-list-toggle-cover: color-mix(in oklab, var(--omm-text-muted), var(--omm-surface) 70%);--omm-list-toggle-check: var(--omm-text-muted);position:relative;transition:border-color .12s ease-in-out;overflow:hidden}:host ::ng-deep .omm-list-item-toggle:before,:host ::ng-deep .omm-list-item-toggle:after{content:\"\";position:absolute;inset:2px;opacity:0;pointer-events:none;transition:opacity .12s ease-in-out,background-color .12s ease-in-out,transform .12s ease-in-out;border-radius:2px}:host ::ng-deep .omm-list-item-toggle:before{background-color:var(--omm-list-toggle-cover)}:host ::ng-deep .omm-list-item-toggle:after{background-color:var(--omm-list-toggle-check);-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.5l2.5 2.5 5-5' stroke='black' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/70% 70% no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.5l2.5 2.5 5-5' stroke='black' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/70% 70% no-repeat;transform:scale(.6)}@media(hover:hover){:host ::ng-deep [role=option]:not([data-selectable=false]):hover .omm-list-item-toggle:before,:host ::ng-deep [role=option]:not([data-selectable=false]):hover .omm-list-item-toggle:after{opacity:1;transform:none}:host ::ng-deep [role=option]:not([data-selected=true]) .omm-list-item-toggle:hover{--omm-list-toggle-check: var(--omm-text);--omm-list-toggle-cover: color-mix(in oklab, var(--omm-text-muted), var(--omm-surface) 60%)}}:host ::ng-deep [role=option][data-selected=true] .omm-list-item-toggle{--omm-list-toggle-cover: var(--omm-accent);--omm-list-toggle-check: var(--omm-on-accent);border-color:var(--omm-accent)}:host ::ng-deep [role=option][data-selected=true] .omm-list-item-toggle:before,:host ::ng-deep [role=option][data-selected=true] .omm-list-item-toggle:after{opacity:1;transform:none}\n"], dependencies: [{ kind: "directive", type: DragSelect, selector: "[ommDragSelect]", inputs: ["selectables", "yuvDragSelect"], outputs: ["dragSelectStart", "dragSelectChange", "dragSelect"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: List, decorators: [{
            type: Component,
            args: [{ selector: 'omm-list', imports: [DragSelect], host: {
                        role: 'listbox',
                        'aria-orientation': 'vertical',
                        '[attr.aria-multiselectable]': 'multi() || null',
                        '(keydown)': 'onKeyDown($event)',
                    }, template: "<div class=\"container\"\r\n     #container\r\n     [class.container--kb-highlight]=\"highlightByKeyboard() && highlightIndex() >= 0\"\r\n     ommDragSelect\r\n     [selectables]=\"selectableEls()\"\r\n     [yuvDragSelect]=\"{ disabled: !multi() || isTouch() }\"\r\n     (dragSelectStart)=\"onDragSelectStart($event)\"\r\n     (dragSelectChange)=\"onDragSelectChange($event)\"\r\n     (pointerover)=\"onPointerOver($event)\"\r\n     (pointerleave)=\"hideHighlight()\"\r\n     (focusin)=\"onFocusIn($event)\"\r\n     (focusout)=\"onFocusOut($event)\">\r\n    <!-- Hover background shared by all rows: it stretches from row to row (see list.scss). -->\r\n    <div #highlight class=\"list-highlight\" [class.list-highlight--visible]=\"highlightIndex() >= 0\"\r\n         aria-hidden=\"true\"></div>\r\n    <ng-content></ng-content>\r\n</div>\r\n", styles: ["@property --hl-top{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-bottom{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-left{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-right{syntax: \"<length>\"; inherits: false; initial-value: 0px;}:host{--bottom-offset: 0;--omm-list-highlight-corner: 0;--list-fade: var(--omm-spring-400-34);--list-lead: var(--omm-spring-620-36);--list-trail: var(--omm-spring-200-20);--_inset-block: var(--omm-list-highlight-inset-block, var(--omm-list-highlight-inset, 0px));--_inset-inline: var(--omm-list-highlight-inset-inline, var(--omm-list-highlight-inset, 0px));display:block}@media(prefers-reduced-motion:reduce){:host{--list-lead: .12s ease-out;--list-trail: .12s ease-out}}:host .container{position:relative;margin:0;padding:0;overflow-y:auto;max-height:100%;min-height:100%;padding-block-end:var(--bottom-offset);box-sizing:border-box}:host .list-highlight{--_top: max(0px, var(--hl-top));--_left: max(0px, var(--hl-left));position:absolute;top:calc(var(--_top) + var(--_inset-block));left:calc(var(--_left) + var(--_inset-inline));height:max(0px,min(var(--hl-bottom),var(--hl-max-bottom, 1000000px)) - var(--_top) - 2 * var(--_inset-block));width:max(0px,min(var(--hl-right),var(--hl-max-right, 1000000px)) - var(--_left) - 2 * var(--_inset-inline));border-radius:var(--omm-list-highlight-corner);background-color:var(--omm-active-background);display:none;opacity:0;pointer-events:none;--t-top: var(--list-trail);--t-bottom: var(--list-lead);--t-left: var(--list-trail);--t-right: var(--list-lead);transition:opacity var(--list-fade),display var(--list-fade) allow-discrete,--hl-top var(--t-top),--hl-bottom var(--t-bottom),--hl-left var(--t-left),--hl-right var(--t-right)}:host .list-highlight[data-dir-y=up]{--t-top: var(--list-lead);--t-bottom: var(--list-trail)}:host .list-highlight[data-dir-x=left]{--t-left: var(--list-lead);--t-right: var(--list-trail)}:host .list-highlight.list-highlight--visible{display:block;opacity:1}@starting-style{:host .list-highlight.list-highlight--visible{opacity:0}}:host .list-highlight.list-highlight--instant{transition:opacity var(--list-fade),display var(--list-fade) allow-discrete}:host .container:not(.container--kb-highlight) ::ng-deep [role=option]:focus-visible{outline:1.5px solid color-mix(in srgb,var(--omm-accent) 55%,transparent);outline-offset:-1.5px;border-radius:var(--omm-list-highlight-corner)}:host ::ng-deep [role=option]{--indicator-size: 3px;--indicator-inset: 2px;--indicator-color: var(--omm-accent);--omm-list-checkbox-size: 18px;--omm-list-checkbox-gap: 12px;display:flex;cursor:pointer;position:relative;isolation:isolate;outline:0;transition:padding-inline-end .15s ease-in-out;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}:host ::ng-deep [role=option]:before{content:\"\";position:absolute;inset-block:var(--_inset-block);inset-inline:var(--_inset-inline);z-index:-1;border-radius:var(--omm-list-highlight-corner);background-color:transparent;pointer-events:none;transition:background-color .2s ease-in-out}:host ::ng-deep [role=option][aria-selected=true],:host ::ng-deep [role=option][data-selected=true]{color:var(--omm-accent)}:host ::ng-deep [role=option][aria-selected=true]:before,:host ::ng-deep [role=option][data-selected=true]:before{background-color:var(--omm-selected-background)}:host ::ng-deep [role=option][data-selection-mode=true]:not([data-selectable=false]){padding-inline-end:calc(var(--omm-list-checkbox-size) + var(--omm-list-checkbox-gap) * 2)}:host ::ng-deep [role=option][data-selection-mode=true]:not([data-selectable=false]):after{content:\"\";position:absolute;inset-inline-end:var(--omm-list-checkbox-gap);top:50%;width:var(--omm-list-checkbox-size);height:var(--omm-list-checkbox-size);margin-top:calc(var(--omm-list-checkbox-size) / -2);border:1.5px solid currentColor;border-radius:4px;opacity:.6;box-sizing:border-box;transition:background-color .12s ease-in-out,opacity .12s ease-in-out}:host ::ng-deep [role=option][data-selection-mode=true][data-selected=true]:after{background-color:var(--omm-accent);border-color:var(--omm-accent);opacity:1;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.5l2.5 2.5 5-5' stroke='white' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:center;background-size:70% 70%}:host ::ng-deep [role=option][data-selection-mode=true]:has(.omm-list-item-toggle){padding-inline-end:0}:host ::ng-deep [role=option][data-selection-mode=true]:has(.omm-list-item-toggle):after{display:none}:host ::ng-deep .omm-list-item-toggle{--omm-list-toggle-cover: color-mix(in oklab, var(--omm-text-muted), var(--omm-surface) 70%);--omm-list-toggle-check: var(--omm-text-muted);position:relative;transition:border-color .12s ease-in-out;overflow:hidden}:host ::ng-deep .omm-list-item-toggle:before,:host ::ng-deep .omm-list-item-toggle:after{content:\"\";position:absolute;inset:2px;opacity:0;pointer-events:none;transition:opacity .12s ease-in-out,background-color .12s ease-in-out,transform .12s ease-in-out;border-radius:2px}:host ::ng-deep .omm-list-item-toggle:before{background-color:var(--omm-list-toggle-cover)}:host ::ng-deep .omm-list-item-toggle:after{background-color:var(--omm-list-toggle-check);-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.5l2.5 2.5 5-5' stroke='black' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/70% 70% no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.5l2.5 2.5 5-5' stroke='black' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/70% 70% no-repeat;transform:scale(.6)}@media(hover:hover){:host ::ng-deep [role=option]:not([data-selectable=false]):hover .omm-list-item-toggle:before,:host ::ng-deep [role=option]:not([data-selectable=false]):hover .omm-list-item-toggle:after{opacity:1;transform:none}:host ::ng-deep [role=option]:not([data-selected=true]) .omm-list-item-toggle:hover{--omm-list-toggle-check: var(--omm-text);--omm-list-toggle-cover: color-mix(in oklab, var(--omm-text-muted), var(--omm-surface) 60%)}}:host ::ng-deep [role=option][data-selected=true] .omm-list-item-toggle{--omm-list-toggle-cover: var(--omm-accent);--omm-list-toggle-check: var(--omm-on-accent);border-color:var(--omm-accent)}:host ::ng-deep [role=option][data-selected=true] .omm-list-item-toggle:before,:host ::ng-deep [role=option][data-selected=true] .omm-list-item-toggle:after{opacity:1;transform:none}\n"] }]
        }], propDecorators: { multi: [{ type: i0.Input, args: [{ isSignal: true, alias: "multi", required: false }] }], activateOnClick: [{ type: i0.Input, args: [{ isSignal: true, alias: "activateOnClick", required: false }] }], selectionKey: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectionKey", required: false }] }], itemActivate: [{ type: i0.Output, args: ["itemActivate"] }], selectionChange: [{ type: i0.Output, args: ["selectionChange"] }], selectionModeChange: [{ type: i0.Output, args: ["selectionModeChange"] }], items: [{ type: i0.ContentChildren, args: [i0.forwardRef(() => ListItem), { isSignal: true }] }], container: [{ type: i0.ViewChild, args: ['container', { isSignal: true }] }], highlight: [{ type: i0.ViewChild, args: ['highlight', { isSignal: true }] }] } });

/**
 * Marks an element inside an `ommListItem` as the row's selection checkbox
 * (e.g. a file-type badge). The list renders it as a checkbox when the row is
 * hovered (pointer devices), selected, or the list has a selection / is in
 * touch selection mode. Pair with `activateOnClick` on the list so a click on
 * the rest of the row opens the item.
 *
 * Pointer: clicking the toggle toggles the row (shift extends a range).
 * Touch: the toggle only reacts once long-press has entered selection mode, at
 * which point the whole row toggles anyway — so the click just bubbles.
 *
 * Keyboard selection stays on the row (Space), so the toggle is not focusable
 * and hidden from assistive tech; the row already exposes `aria-selected`.
 */
class ListItemToggle {
    #item = inject(ListItem);
    onClick(event) {
        const list = this.#item.list;
        if (list.isTouch() || !list.multi() || !this.#item.selectable() || this.#item.disabled)
            return;
        event.stopPropagation();
        list.handleToggleClick(this.#item.index(), event);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ListItemToggle, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.7", type: ListItemToggle, isStandalone: true, selector: "[ommListItemToggle]", host: { attributes: { "aria-hidden": "true" }, listeners: { "click": "onClick($event)", "dblclick": "$event.stopPropagation()" }, classAttribute: "omm-list-item-toggle" }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ListItemToggle, decorators: [{
            type: Directive,
            args: [{
                    selector: '[ommListItemToggle]',
                    host: {
                        class: 'omm-list-item-toggle',
                        'aria-hidden': 'true',
                        '(click)': 'onClick($event)',
                        '(dblclick)': '$event.stopPropagation()',
                    },
                }]
        }] });

let nextId$1 = 0;
/**
 * Select with spring motion, all of it in CSS (see select.scss): the menu
 * drops open with a little overshoot, rows fall in one after another, the
 * highlight stretches between rows, and a picked value draws its check and
 * rolls up into the trigger. This class only tells the CSS where the
 * highlight goes and which way it is moving.
 */
class Select {
    options = input.required(...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    required = input(false, ...(ngDevMode ? [{ debugName: "required" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
    /**
     * Accessible name of the select, for when no visible label names it. Screen
     * readers announce it together with the current value ("Category, Food").
     */
    ariaLabel = input(...(ngDevMode ? [undefined, { debugName: "ariaLabel" }] : /* istanbul ignore next */ []));
    selectionChange = output();
    /** Disabled by the `disabled` input or by a disabled form control. */
    isDisabled = computed(() => this.disabled() || this.#formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    #formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "#formDisabled" }] : /* istanbul ignore next */ []));
    optionsContainerMaxHeight = 300;
    /** Rows after this many enter together, so long lists don't trickle in. */
    maxStagger = 8;
    uid = nextId$1++;
    isOpen = signal(false, ...(ngDevMode ? [{ debugName: "isOpen" }] : /* istanbul ignore next */ []));
    selectedValue = signal(null, ...(ngDevMode ? [{ debugName: "selectedValue" }] : /* istanbul ignore next */ []));
    highlightedIndex = signal(-1, ...(ngDevMode ? [{ debugName: "highlightedIndex" }] : /* istanbul ignore next */ []));
    /** Set when an option was picked: the menu lingers a moment so its check can draw. */
    picked = signal(false, ...(ngDevMode ? [{ debugName: "picked" }] : /* istanbul ignore next */ []));
    // The value only rolls once the select is on screen, not on first render.
    #ready = signal(false, ...(ngDevMode ? [{ debugName: "#ready" }] : /* istanbul ignore next */ []));
    rollIn = computed(() => (this.#ready() ? 'select-roll-in' : ''), ...(ngDevMode ? [{ debugName: "rollIn" }] : /* istanbul ignore next */ []));
    triggerButton = viewChild.required('triggerButton');
    dropdown = viewChild.required('dropdown');
    highlight = viewChild.required('highlight');
    optionEls = viewChildren('option', ...(ngDevMode ? [{ debugName: "optionEls" }] : /* istanbul ignore next */ []));
    chevronIcon = ChevronDown;
    triggerButtonId = `app-select-trigger-${this.uid}`;
    dropdownId = `app-select-dropdown-${this.uid}`;
    listboxId = `app-select-listbox-${this.uid}`;
    labelId = `app-select-label-${this.uid}`;
    valueId = `app-select-value-${this.uid}`;
    displayValue = computed(() => {
        const selected = this.selectedValue();
        if (selected === null)
            return this.placeholder() || '';
        return this.options().find((opt) => this.#compareValues(opt.value, selected))?.label || '';
    }, ...(ngDevMode ? [{ debugName: "displayValue" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onValidatorChange = () => { };
    onTouched = () => { };
    constructor() {
        afterNextRender(() => this.#ready.set(true));
    }
    // ControlValueAccessor
    writeValue(value) {
        this.selectedValue.set(value !== null && value !== undefined ? value : null);
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.#formDisabled.set(isDisabled);
        if (isDisabled && this.isOpen())
            this.closeDropdown();
    }
    // Validator. Only null/undefined count as empty: 0, false and '' are values.
    validate(_) {
        const value = this.selectedValue();
        return this.required() && (value === null || value === undefined) ? { required: true } : null;
    }
    registerOnValidatorChange(fn) {
        this.onValidatorChange = fn;
    }
    #requiredChanged = effect(() => {
        this.required();
        untracked(() => this.onValidatorChange());
    }, ...(ngDevMode ? [{ debugName: "#requiredChanged" }] : /* istanbul ignore next */ []));
    // Event handlers
    onTriggerClick() {
        if (this.isDisabled())
            return;
        this.onTouched();
        if (this.isOpen()) {
            this.closeDropdown();
        }
        else {
            this.#openDropdown();
        }
    }
    // When the dropdown is open, focus has moved to the option elements, so this
    // handler only needs to deal with the closed state.
    onTriggerKeydown(event) {
        if (this.isDisabled() || this.isOpen())
            return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            this.#openDropdown();
        }
    }
    onOptionClick(option, evt) {
        evt.preventDefault();
        if (this.isDisabled() || option.disabled)
            return;
        this.#selectOption(option);
        this.picked.set(true);
        this.closeDropdown();
        this.triggerButton()?.nativeElement.focus();
    }
    onOptionPointer(index) {
        if (!this.isOpen() || this.options()[index]?.disabled)
            return;
        this.#moveHighlightTo(index);
    }
    onOptionKeydown(event) {
        switch (event.key) {
            case 'Enter':
            case ' ': {
                event.preventDefault();
                const option = this.options()[this.highlightedIndex()];
                if (option)
                    this.onOptionClick(option, event);
                break;
            }
            case 'ArrowDown':
                event.preventDefault();
                this.#moveHighlight(1);
                break;
            case 'ArrowUp':
                event.preventDefault();
                this.#moveHighlight(-1);
                break;
            case 'Home':
                event.preventDefault();
                this.#moveHighlightToFirst();
                break;
            case 'End':
                event.preventDefault();
                this.#moveHighlightToLast();
                break;
            case 'Escape':
            case 'Tab':
                event.preventDefault();
                this.closeDropdown();
                this.triggerButton()?.nativeElement.focus();
                break;
        }
    }
    // Light dismiss. The dropdown is a modal dialog, so its ::backdrop covers the
    // whole viewport and catches every outside click; for those clicks the target
    // is the dialog itself. Clicks on the dialog's own padding also target the
    // dialog, so the coordinates tell the two apart. Listening for `click` (not
    // `mousedown`) means the backdrop uses up the dismissing click: nothing
    // underneath is activated, and clicking the trigger closes without reopening.
    onDialogClick(event) {
        const dialog = this.dropdown().nativeElement;
        if (event.target !== dialog)
            return;
        const rect = dialog.getBoundingClientRect();
        const inside = event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;
        if (inside)
            return;
        this.closeDropdown();
        // The browser restores focus on close only if something was focused before
        // showModal(); a mouse click doesn't focus the trigger in every browser.
        this.triggerButton().nativeElement.focus();
    }
    // Helpers
    #openDropdown() {
        const sv = this.selectedValue();
        const selectedIdx = sv !== null ? this.options().findIndex((opt) => this.#compareValues(opt.value, sv)) : -1;
        const initialIndex = selectedIdx >= 0 ? selectedIdx : this.options().findIndex((opt) => !opt.disabled);
        this.picked.set(false);
        this.isOpen.set(true);
        this.highlightedIndex.set(initialIndex);
        requestAnimationFrame(() => {
            const dropdown = this.dropdown()?.nativeElement;
            const trigger = this.triggerButton()?.nativeElement;
            if (!dropdown || !trigger || !this.isOpen())
                return;
            // The trigger may be mid-squash (it scales down while pressed), so take
            // its unscaled size around the same centre.
            const scaled = trigger.getBoundingClientRect();
            const width = trigger.offsetWidth || scaled.width;
            const height = trigger.offsetHeight || scaled.height;
            const centerX = scaled.left + scaled.width / 2;
            const centerY = scaled.top + scaled.height / 2;
            const rect = {
                left: centerX - width / 2,
                top: centerY - height / 2,
                bottom: centerY + height / 2,
            };
            const viewportHeight = window.innerHeight;
            // Gap between the trigger and the dropdown, and the minimum breathing
            // room we keep against the viewport edge.
            const gap = 4;
            const viewportMargin = 8;
            // The dropdown is a top-layer dialog, so it sits outside whatever padding
            // the app shell uses to stay clear of the system bars. On Android the
            // WebView runs edge-to-edge, which means `innerHeight` includes them —
            // measure against the safe area or a dropdown opening downwards near the
            // bottom ends up under the gesture bar.
            const rootStyle = getComputedStyle(document.documentElement);
            const safeTop = parseFloat(rootStyle.getPropertyValue('--omm-safe-area-top')) || 0;
            const safeBottom = parseFloat(rootStyle.getPropertyValue('--omm-safe-area-bottom')) || 0;
            const spaceBelow = viewportHeight - safeBottom - rect.bottom - gap - viewportMargin;
            const spaceAbove = rect.top - safeTop - gap - viewportMargin;
            // Prefer opening below; only flip up when below can't fit the desired
            // height and above genuinely has more room.
            const shouldOpenAbove = spaceBelow < this.optionsContainerMaxHeight && spaceAbove > spaceBelow;
            const available = Math.max(0, shouldOpenAbove ? spaceAbove : spaceBelow);
            const maxHeight = Math.min(this.optionsContainerMaxHeight, available);
            dropdown.style.left = `${rect.left}px`;
            dropdown.style.minWidth = `${width}px`;
            dropdown.style.top = shouldOpenAbove ? 'auto' : `${rect.bottom + gap}px`;
            dropdown.style.bottom = shouldOpenAbove ? `${viewportHeight - rect.top + gap}px` : 'auto';
            dropdown.style.maxHeight = `${maxHeight}px`;
            // The menu unfolds away from the trigger.
            dropdown.classList.toggle('select-dropdown--above', shouldOpenAbove);
            dropdown.showModal();
            // Keep the menu on screen horizontally; it may be wider than the trigger.
            const overflowRight = rect.left + dropdown.offsetWidth - (window.innerWidth - viewportMargin);
            if (overflowRight > 0) {
                dropdown.style.left = `${Math.max(viewportMargin, rect.left - overflowRight)}px`;
            }
            const initialEl = this.optionEls()[initialIndex]?.nativeElement;
            initialEl?.scrollIntoView?.({ block: 'nearest' });
            this.#placeHighlight(initialIndex, true);
            if (initialEl) {
                initialEl.focus({ preventScroll: true });
            }
            else {
                dropdown.focus();
            }
        });
    }
    // Closing is instant as far as the DOM is concerned: the dialog closes, focus
    // can go back to the trigger, and tests see it closed. The fold-away is a CSS
    // exit transition (`transition-behavior: allow-discrete`).
    closeDropdown() {
        this.isOpen.set(false);
        this.highlightedIndex.set(-1);
        this.dropdown()?.nativeElement.close();
    }
    #selectOption(option) {
        this.selectedValue.set(option.value);
        this.onChange(option.value);
        this.selectionChange.emit(option.value);
    }
    #moveHighlightTo(index) {
        if (index === this.highlightedIndex())
            return;
        this.#placeHighlight(index, false);
        this.highlightedIndex.set(index);
    }
    /**
     * Moves the highlight to a row. Its top and bottom edges transition on
     * different springs depending on the direction (select.scss), which makes it
     * stretch between rows. `instant` places it without any motion.
     */
    #placeHighlight(index, instant) {
        const el = this.optionEls()[index]?.nativeElement;
        const hl = this.highlight()?.nativeElement;
        if (!el || !hl)
            return;
        const from = this.highlightedIndex();
        hl.dataset['dir'] = index >= from ? 'down' : 'up';
        if (instant)
            hl.classList.add('select-highlight--instant');
        hl.style.setProperty('--hl-top', `${el.offsetTop}px`);
        hl.style.setProperty('--hl-bottom', `${el.offsetTop + el.offsetHeight}px`);
        if (instant) {
            hl.getBoundingClientRect(); // apply the new place before transitions come back
            hl.classList.remove('select-highlight--instant');
        }
    }
    // Focuses the option at the given index, scrolls it into view and moves the highlight.
    #focusOption(index) {
        const el = this.optionEls()[index]?.nativeElement;
        if (!el)
            return;
        this.#moveHighlightTo(index);
        el.focus({ preventScroll: true });
        el.scrollIntoView?.({ block: 'nearest' });
    }
    #moveHighlight(direction) {
        const opts = this.options();
        let next = this.highlightedIndex() + direction;
        while (next >= 0 && next < opts.length && opts[next].disabled)
            next += direction;
        if (next >= 0 && next < opts.length)
            this.#focusOption(next);
    }
    #moveHighlightToFirst() {
        const idx = this.options().findIndex((o) => !o.disabled);
        if (idx >= 0)
            this.#focusOption(idx);
    }
    #moveHighlightToLast() {
        const opts = this.options();
        for (let i = opts.length - 1; i >= 0; i--) {
            if (!opts[i].disabled) {
                this.#focusOption(i);
                return;
            }
        }
    }
    #compareValues(a, b) {
        if (a === b)
            return true;
        if (a && b && typeof a === 'object' && typeof b === 'object') {
            return JSON.stringify(a) === JSON.stringify(b);
        }
        return false;
    }
    // Template helpers
    getOptionId(flatIndex) {
        return `${this.listboxId}-option-${flatIndex}`;
    }
    isOptionHighlighted(flatIndex) {
        return this.highlightedIndex() === flatIndex;
    }
    isSelected(option) {
        const sv = this.selectedValue();
        return sv !== null && this.#compareValues(option.value, sv);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Select, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: Select, isStandalone: true, selector: "omm-select", inputs: { options: { classPropertyName: "options", publicName: "options", isSignal: true, isRequired: true, transformFunction: null }, required: { classPropertyName: "required", publicName: "required", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { selectionChange: "selectionChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => Select),
                multi: true,
            },
            {
                provide: NG_VALIDATORS,
                useExisting: forwardRef(() => Select),
                multi: true,
            },
        ], viewQueries: [{ propertyName: "triggerButton", first: true, predicate: ["triggerButton"], descendants: true, isSignal: true }, { propertyName: "dropdown", first: true, predicate: ["dropdown"], descendants: true, isSignal: true }, { propertyName: "highlight", first: true, predicate: ["highlight"], descendants: true, isSignal: true }, { propertyName: "optionEls", predicate: ["option"], descendants: true, isSignal: true }], ngImport: i0, template: "@let hasValue = selectedValue() !== null;\n<button #triggerButton type=\"button\" [id]=\"triggerButtonId\" class=\"select-trigger\"\n  [class.select-trigger--open]=\"isOpen()\" [class.select-trigger--disabled]=\"isDisabled()\"\n  [class.select-trigger--has-value]=\"hasValue\" [disabled]=\"isDisabled()\" [attr.aria-expanded]=\"isOpen()\"\n  [attr.aria-haspopup]=\"'listbox'\" [attr.aria-controls]=\"listboxId\"\n  [attr.aria-labelledby]=\"ariaLabel() ? labelId + ' ' + valueId : null\" (click)=\"onTriggerClick()\"\n  (keydown)=\"onTriggerKeydown($event)\">\n\n  @if (ariaLabel()) {\n  <span [id]=\"labelId\" hidden>{{ ariaLabel() }}</span>\n  }\n\n  <!-- A new label is a new element: it rolls in while the old one rolls out. -->\n  <span [id]=\"valueId\" class=\"select-value\" [class.select-value--placeholder]=\"!hasValue\">\n    @for (label of [displayValue()]; track label) {\n    <span class=\"select-value-label\" [animate.enter]=\"rollIn()\" animate.leave=\"select-roll-out\">{{ label }}</span>\n    }\n  </span>\n\n  <lucide-icon class=\"select-chevron\" [img]=\"chevronIcon\"></lucide-icon>\n</button>\n\n<dialog #dropdown [id]=\"dropdownId\" class=\"select-dropdown\" [class.select-dropdown--picked]=\"picked()\"\n  tabindex=\"-1\" [attr.aria-labelledby]=\"ariaLabel() ? labelId : triggerButtonId\" (close)=\"closeDropdown()\"\n  (click)=\"onDialogClick($event)\">\n\n  <!-- The menu's background, on its own so it can spring open without stretching the rows. -->\n  <div class=\"select-panel\" aria-hidden=\"true\"></div>\n\n  <div [id]=\"listboxId\" class=\"select-options\" role=\"listbox\" (keydown)=\"onOptionKeydown($event)\"\n    [attr.aria-activedescendant]=\"highlightedIndex() >= 0 ? getOptionId(highlightedIndex()) : null\">\n\n    <div #highlight class=\"select-highlight\" [class.select-highlight--visible]=\"highlightedIndex() >= 0\"\n      aria-hidden=\"true\"></div>\n\n    @if(options().length === 0){\n    <div class=\"select-no-options\">\u2026</div>\n    }\n\n    @for(item of options(); track $index){\n    @let selected = isSelected(item);\n    <div #option class=\"select-option\" [id]=\"getOptionId($index)\" [style.--i]=\"$index < maxStagger ? $index : maxStagger\"\n      [class.select-option--selected]=\"selected\" [class.select-option--highlighted]=\"isOptionHighlighted($index)\"\n      [class.select-option--disabled]=\"item.disabled\" role=\"option\" [attr.aria-selected]=\"selected\"\n      [attr.aria-disabled]=\"item.disabled\" tabindex=\"-1\" (pointerenter)=\"onOptionPointer($index)\"\n      (pointermove)=\"onOptionPointer($index)\" (click)=\"onOptionClick(item, $event)\">\n      <span class=\"select-option-label\">{{ item.label }}</span>\n      <svg class=\"select-check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n        <path d=\"M5 12.5l4.5 4.5L19 7.5\" />\n      </svg>\n    </div>\n    }\n  </div>\n</dialog>\n", styles: ["@property --hl-top{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-bottom{syntax: \"<length>\"; inherits: false; initial-value: 0px;}:host{--select-menu-padding: var(--omm-spacing-xs);--select-menu-corner: var(--omm-corner);--select-row-corner: calc(var(--select-menu-corner) - var(--select-menu-padding));--select-menu: var(--omm-spring-300-23);--select-menu-close-ms: var(--omm-spring-300-23-arrive-ms);--select-menu-close: var(--omm-spring-300-23-arrive);--select-chevron: var(--omm-spring-300-18);--select-fade: var(--omm-spring-400-34);--select-row: var(--omm-spring-300-24);--select-check: var(--omm-spring-260-26);--select-roll: var(--omm-spring-340-26);--select-lead: var(--omm-spring-620-36);--select-trail: var(--omm-spring-200-20);--select-press: var(--omm-spring-500-18);--select-stagger: 45ms;--select-drop: -14px;--select-pick-pause: .24s;position:relative;width:100%}@media(prefers-reduced-motion:reduce){:host{--select-lead: .12s ease-out;--select-trail: .12s ease-out;--select-stagger: 0ms;--select-drop: 0px}}:host .select-trigger{outline:0;background-color:transparent;border:0;width:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--omm-spacing-xs);padding:0;line-height:normal;border-radius:var(--omm-corner-xs);transition:scale var(--select-press)}:host .select-trigger:active:not(:disabled){scale:.965;transition:none}:host .select-trigger:hover{background-color:transparent}:host .select-trigger:focus-visible{outline:2px solid var(--omm-accent);outline-offset:2px}:host .select-value{display:inline-grid;overflow:hidden;text-align:start}:host .select-value.select-value--placeholder{color:var(--omm-text-muted)}:host .select-value-label{grid-area:1/1;white-space:nowrap}:host .select-roll-in{animation:select-roll-in var(--select-roll) both}:host .select-roll-out{animation:select-roll-out var(--select-roll) both}:host .select-chevron{display:inline-flex;flex:none;margin-block:calc((1lh - var(--omm-icon-size)) / 2);color:var(--omm-text-muted);transition:rotate var(--select-chevron)}:host .select-trigger[aria-expanded=true] .select-chevron{rotate:180deg}:host dialog.select-dropdown{--close-delay: 0ms;position:fixed;margin:0;padding:0;overflow:visible;width:max-content;max-width:calc(100vw - 16px);border:0;outline:0;box-shadow:none;background:transparent;color:var(--omm-text);opacity:0;pointer-events:none;transition:opacity var(--select-fade) var(--close-delay),display var(--select-menu-close-ms) var(--close-delay) allow-discrete,overlay var(--select-menu-close-ms) var(--close-delay) allow-discrete}:host dialog.select-dropdown::backdrop{-webkit-backdrop-filter:none;backdrop-filter:none;background-color:transparent}:host dialog.select-dropdown:not([open])::backdrop{pointer-events:none}:host dialog.select-dropdown.select-dropdown--picked{--close-delay: var(--select-pick-pause)}:host dialog.select-dropdown[open]{opacity:1;pointer-events:auto;transition:opacity var(--select-fade)}@starting-style{:host dialog.select-dropdown[open]{opacity:0}}:host .select-panel{position:absolute;inset:0;border:1px solid var(--omm-pane-surface-outline);border-radius:var(--select-menu-corner);background-color:var(--omm-pane-surface);transform-origin:50% 0;scale:.9 0;transition:scale var(--select-menu-close) var(--close-delay)}:host .select-options{position:relative;max-height:inherit;padding:var(--select-menu-padding);overflow-y:auto;overscroll-behavior:contain;clip-path:inset(0 0 100% 0);transition:clip-path var(--select-menu-close) var(--close-delay)}:host .select-dropdown--above .select-panel{transform-origin:50% 100%}:host .select-dropdown--above .select-options{clip-path:inset(100% 0 0 0)}:host dialog[open] .select-panel{scale:1;transition:scale var(--select-menu)}@starting-style{:host dialog[open] .select-panel{scale:.9 0}}:host dialog[open] .select-options{clip-path:inset(0);transition:clip-path var(--select-menu)}@starting-style{:host dialog[open] .select-options{clip-path:inset(0 0 100% 0)}}@starting-style{:host dialog[open].select-dropdown--above .select-options{clip-path:inset(100% 0 0 0)}}:host .select-option{position:relative;display:flex;align-items:center;gap:var(--omm-spacing);min-height:2.75rem;padding-inline:var(--omm-spacing-s);border-radius:var(--select-row-corner);cursor:pointer;opacity:0;translate:0 var(--select-drop);transition:opacity var(--select-menu-close) var(--close-delay),translate var(--select-menu-close) var(--close-delay)}:host .select-option:focus-visible{outline:none}:host .select-option.select-option--disabled{color:var(--omm-text-muted);cursor:default}:host dialog[open] .select-option{opacity:1;translate:0;transition:opacity var(--select-row),translate var(--select-row);transition-delay:calc(50ms + var(--i, 0) * var(--select-stagger))}@starting-style{:host dialog[open] .select-option{opacity:0;translate:0 var(--select-drop)}}:host .select-option-label{flex:1;white-space:nowrap}:host .select-check{flex:none;width:1.125rem;height:1.125rem;color:var(--omm-accent)}:host .select-check path{stroke-dasharray:22;stroke-dashoffset:22;transition:stroke-dashoffset var(--select-check)}:host .select-option--selected .select-check path{stroke-dashoffset:0}:host .select-highlight{position:absolute;top:var(--hl-top);height:calc(var(--hl-bottom) - var(--hl-top));inset-inline:var(--select-menu-padding);border-radius:var(--select-row-corner);background-color:var(--omm-overlay-weak);opacity:0;pointer-events:none;transition:opacity var(--select-fade),--hl-top var(--select-trail),--hl-bottom var(--select-lead)}:host .select-highlight[data-dir=up]{transition:opacity var(--select-fade),--hl-top var(--select-lead),--hl-bottom var(--select-trail)}:host .select-highlight.select-highlight--visible{opacity:1}:host .select-highlight.select-highlight--instant{transition:none}:host .select-no-options{padding:var(--omm-spacing-s);color:var(--omm-text-muted)}@keyframes select-roll-in{0%{translate:0 100%;opacity:0}}@keyframes select-roll-out{to{translate:0 -100%;opacity:0}}\n"], dependencies: [{ kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Select, decorators: [{
            type: Component,
            args: [{ selector: 'omm-select', imports: [LucideAngularModule], providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => Select),
                            multi: true,
                        },
                        {
                            provide: NG_VALIDATORS,
                            useExisting: forwardRef(() => Select),
                            multi: true,
                        },
                    ], template: "@let hasValue = selectedValue() !== null;\n<button #triggerButton type=\"button\" [id]=\"triggerButtonId\" class=\"select-trigger\"\n  [class.select-trigger--open]=\"isOpen()\" [class.select-trigger--disabled]=\"isDisabled()\"\n  [class.select-trigger--has-value]=\"hasValue\" [disabled]=\"isDisabled()\" [attr.aria-expanded]=\"isOpen()\"\n  [attr.aria-haspopup]=\"'listbox'\" [attr.aria-controls]=\"listboxId\"\n  [attr.aria-labelledby]=\"ariaLabel() ? labelId + ' ' + valueId : null\" (click)=\"onTriggerClick()\"\n  (keydown)=\"onTriggerKeydown($event)\">\n\n  @if (ariaLabel()) {\n  <span [id]=\"labelId\" hidden>{{ ariaLabel() }}</span>\n  }\n\n  <!-- A new label is a new element: it rolls in while the old one rolls out. -->\n  <span [id]=\"valueId\" class=\"select-value\" [class.select-value--placeholder]=\"!hasValue\">\n    @for (label of [displayValue()]; track label) {\n    <span class=\"select-value-label\" [animate.enter]=\"rollIn()\" animate.leave=\"select-roll-out\">{{ label }}</span>\n    }\n  </span>\n\n  <lucide-icon class=\"select-chevron\" [img]=\"chevronIcon\"></lucide-icon>\n</button>\n\n<dialog #dropdown [id]=\"dropdownId\" class=\"select-dropdown\" [class.select-dropdown--picked]=\"picked()\"\n  tabindex=\"-1\" [attr.aria-labelledby]=\"ariaLabel() ? labelId : triggerButtonId\" (close)=\"closeDropdown()\"\n  (click)=\"onDialogClick($event)\">\n\n  <!-- The menu's background, on its own so it can spring open without stretching the rows. -->\n  <div class=\"select-panel\" aria-hidden=\"true\"></div>\n\n  <div [id]=\"listboxId\" class=\"select-options\" role=\"listbox\" (keydown)=\"onOptionKeydown($event)\"\n    [attr.aria-activedescendant]=\"highlightedIndex() >= 0 ? getOptionId(highlightedIndex()) : null\">\n\n    <div #highlight class=\"select-highlight\" [class.select-highlight--visible]=\"highlightedIndex() >= 0\"\n      aria-hidden=\"true\"></div>\n\n    @if(options().length === 0){\n    <div class=\"select-no-options\">\u2026</div>\n    }\n\n    @for(item of options(); track $index){\n    @let selected = isSelected(item);\n    <div #option class=\"select-option\" [id]=\"getOptionId($index)\" [style.--i]=\"$index < maxStagger ? $index : maxStagger\"\n      [class.select-option--selected]=\"selected\" [class.select-option--highlighted]=\"isOptionHighlighted($index)\"\n      [class.select-option--disabled]=\"item.disabled\" role=\"option\" [attr.aria-selected]=\"selected\"\n      [attr.aria-disabled]=\"item.disabled\" tabindex=\"-1\" (pointerenter)=\"onOptionPointer($index)\"\n      (pointermove)=\"onOptionPointer($index)\" (click)=\"onOptionClick(item, $event)\">\n      <span class=\"select-option-label\">{{ item.label }}</span>\n      <svg class=\"select-check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n        <path d=\"M5 12.5l4.5 4.5L19 7.5\" />\n      </svg>\n    </div>\n    }\n  </div>\n</dialog>\n", styles: ["@property --hl-top{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-bottom{syntax: \"<length>\"; inherits: false; initial-value: 0px;}:host{--select-menu-padding: var(--omm-spacing-xs);--select-menu-corner: var(--omm-corner);--select-row-corner: calc(var(--select-menu-corner) - var(--select-menu-padding));--select-menu: var(--omm-spring-300-23);--select-menu-close-ms: var(--omm-spring-300-23-arrive-ms);--select-menu-close: var(--omm-spring-300-23-arrive);--select-chevron: var(--omm-spring-300-18);--select-fade: var(--omm-spring-400-34);--select-row: var(--omm-spring-300-24);--select-check: var(--omm-spring-260-26);--select-roll: var(--omm-spring-340-26);--select-lead: var(--omm-spring-620-36);--select-trail: var(--omm-spring-200-20);--select-press: var(--omm-spring-500-18);--select-stagger: 45ms;--select-drop: -14px;--select-pick-pause: .24s;position:relative;width:100%}@media(prefers-reduced-motion:reduce){:host{--select-lead: .12s ease-out;--select-trail: .12s ease-out;--select-stagger: 0ms;--select-drop: 0px}}:host .select-trigger{outline:0;background-color:transparent;border:0;width:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--omm-spacing-xs);padding:0;line-height:normal;border-radius:var(--omm-corner-xs);transition:scale var(--select-press)}:host .select-trigger:active:not(:disabled){scale:.965;transition:none}:host .select-trigger:hover{background-color:transparent}:host .select-trigger:focus-visible{outline:2px solid var(--omm-accent);outline-offset:2px}:host .select-value{display:inline-grid;overflow:hidden;text-align:start}:host .select-value.select-value--placeholder{color:var(--omm-text-muted)}:host .select-value-label{grid-area:1/1;white-space:nowrap}:host .select-roll-in{animation:select-roll-in var(--select-roll) both}:host .select-roll-out{animation:select-roll-out var(--select-roll) both}:host .select-chevron{display:inline-flex;flex:none;margin-block:calc((1lh - var(--omm-icon-size)) / 2);color:var(--omm-text-muted);transition:rotate var(--select-chevron)}:host .select-trigger[aria-expanded=true] .select-chevron{rotate:180deg}:host dialog.select-dropdown{--close-delay: 0ms;position:fixed;margin:0;padding:0;overflow:visible;width:max-content;max-width:calc(100vw - 16px);border:0;outline:0;box-shadow:none;background:transparent;color:var(--omm-text);opacity:0;pointer-events:none;transition:opacity var(--select-fade) var(--close-delay),display var(--select-menu-close-ms) var(--close-delay) allow-discrete,overlay var(--select-menu-close-ms) var(--close-delay) allow-discrete}:host dialog.select-dropdown::backdrop{-webkit-backdrop-filter:none;backdrop-filter:none;background-color:transparent}:host dialog.select-dropdown:not([open])::backdrop{pointer-events:none}:host dialog.select-dropdown.select-dropdown--picked{--close-delay: var(--select-pick-pause)}:host dialog.select-dropdown[open]{opacity:1;pointer-events:auto;transition:opacity var(--select-fade)}@starting-style{:host dialog.select-dropdown[open]{opacity:0}}:host .select-panel{position:absolute;inset:0;border:1px solid var(--omm-pane-surface-outline);border-radius:var(--select-menu-corner);background-color:var(--omm-pane-surface);transform-origin:50% 0;scale:.9 0;transition:scale var(--select-menu-close) var(--close-delay)}:host .select-options{position:relative;max-height:inherit;padding:var(--select-menu-padding);overflow-y:auto;overscroll-behavior:contain;clip-path:inset(0 0 100% 0);transition:clip-path var(--select-menu-close) var(--close-delay)}:host .select-dropdown--above .select-panel{transform-origin:50% 100%}:host .select-dropdown--above .select-options{clip-path:inset(100% 0 0 0)}:host dialog[open] .select-panel{scale:1;transition:scale var(--select-menu)}@starting-style{:host dialog[open] .select-panel{scale:.9 0}}:host dialog[open] .select-options{clip-path:inset(0);transition:clip-path var(--select-menu)}@starting-style{:host dialog[open] .select-options{clip-path:inset(0 0 100% 0)}}@starting-style{:host dialog[open].select-dropdown--above .select-options{clip-path:inset(100% 0 0 0)}}:host .select-option{position:relative;display:flex;align-items:center;gap:var(--omm-spacing);min-height:2.75rem;padding-inline:var(--omm-spacing-s);border-radius:var(--select-row-corner);cursor:pointer;opacity:0;translate:0 var(--select-drop);transition:opacity var(--select-menu-close) var(--close-delay),translate var(--select-menu-close) var(--close-delay)}:host .select-option:focus-visible{outline:none}:host .select-option.select-option--disabled{color:var(--omm-text-muted);cursor:default}:host dialog[open] .select-option{opacity:1;translate:0;transition:opacity var(--select-row),translate var(--select-row);transition-delay:calc(50ms + var(--i, 0) * var(--select-stagger))}@starting-style{:host dialog[open] .select-option{opacity:0;translate:0 var(--select-drop)}}:host .select-option-label{flex:1;white-space:nowrap}:host .select-check{flex:none;width:1.125rem;height:1.125rem;color:var(--omm-accent)}:host .select-check path{stroke-dasharray:22;stroke-dashoffset:22;transition:stroke-dashoffset var(--select-check)}:host .select-option--selected .select-check path{stroke-dashoffset:0}:host .select-highlight{position:absolute;top:var(--hl-top);height:calc(var(--hl-bottom) - var(--hl-top));inset-inline:var(--select-menu-padding);border-radius:var(--select-row-corner);background-color:var(--omm-overlay-weak);opacity:0;pointer-events:none;transition:opacity var(--select-fade),--hl-top var(--select-trail),--hl-bottom var(--select-lead)}:host .select-highlight[data-dir=up]{transition:opacity var(--select-fade),--hl-top var(--select-lead),--hl-bottom var(--select-trail)}:host .select-highlight.select-highlight--visible{opacity:1}:host .select-highlight.select-highlight--instant{transition:none}:host .select-no-options{padding:var(--omm-spacing-s);color:var(--omm-text-muted)}@keyframes select-roll-in{0%{translate:0 100%;opacity:0}}@keyframes select-roll-out{to{translate:0 -100%;opacity:0}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { options: [{ type: i0.Input, args: [{ isSignal: true, alias: "options", required: true }] }], required: [{ type: i0.Input, args: [{ isSignal: true, alias: "required", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], ariaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaLabel", required: false }] }], selectionChange: [{ type: i0.Output, args: ["selectionChange"] }], triggerButton: [{ type: i0.ViewChild, args: ['triggerButton', { isSignal: true }] }], dropdown: [{ type: i0.ViewChild, args: ['dropdown', { isSignal: true }] }], highlight: [{ type: i0.ViewChild, args: ['highlight', { isSignal: true }] }], optionEls: [{ type: i0.ViewChildren, args: ['option', { isSignal: true }] }] } });

/**
 * Displays a native HTML `<dialog>` confirmation prompt and resolves
 * a promise with the user's choice (`true` for confirm, `false` for reject).
 */
class ConfirmService {
    translate = inject(TranslateService);
    /**
     * Asks before something destructive (delete, remove, overwrite): the dialog
     * gets the danger style and the confirm button says what will happen.
     * @param message - Body text displayed inside the dialog.
     * @param confirmLabel - Names the action, e.g. the translated "Delete".
     * @returns `true` if the user confirmed, `false` otherwise.
     */
    confirmDestructive(message, confirmLabel, opts = {}) {
        return this.confirmWithOption(message, { ...opts, confirmLabel, danger: true }).then((r) => r.confirmed);
    }
    /**
     * Shows a modal confirmation dialog and returns a promise that resolves to the user's choice.
     * Not for destructive actions; use {@link confirmDestructive} for those.
     * @param message - Body text displayed inside the dialog.
     * @param title - Optional heading shown above the message.
     * @param confirmLabel - Custom label for the confirm button (defaults to translated "Confirm").
     * @param rejectLabel - Custom label for the reject button (defaults to translated "Reject").
     * @returns `true` if the user confirmed, `false` otherwise.
     */
    confirm(message, title, confirmLabel, rejectLabel) {
        return this.confirmWithOption(message, { title, confirmLabel, rejectLabel }).then((r) => r.confirmed);
    }
    /**
     * Like `confirm`, but supports an optional checkbox rendered above the buttons.
     * Returns both the confirm result and the checkbox state.
     */
    confirmWithOption(message, opts = {}) {
        return new Promise((resolve) => {
            const cLabel = opts.confirmLabel || this.translate.instant('omm.ui.confirm.button.confirm');
            const rLabel = opts.rejectLabel || this.translate.instant('omm.ui.confirm.button.reject');
            const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
            const dialog = document.createElement('dialog');
            const titleId = `confirm-title-${Math.random().toString(36).slice(2, 10)}`;
            const optionHtml = opts.optionLabel
                ? `<label class="confirm-option"><input type="checkbox" name="option"${opts.optionDefault ? ' checked' : ''}> ${escape(opts.optionLabel)}</label>`
                : '';
            if (opts.title)
                dialog.setAttribute('aria-labelledby', titleId);
            if (opts.danger)
                dialog.classList.add('danger');
            dialog.innerHTML = `
        <form method="dialog" class="confirm-dialog">
          ${opts.title ? `<header><h2 id="${titleId}">${escape(opts.title)}</h2></header>` : ''}
          <main>${escape(message)}${optionHtml}</main>
          <footer>
            <button class="tertiary" value="cancel">${escape(rLabel)}</button>
            <button value="confirm" class="primary">${escape(cLabel)}</button>
          </footer>
        </form>
      `;
            document.body.appendChild(dialog);
            dialog.showModal();
            dialog.addEventListener('close', () => {
                const checkbox = dialog.querySelector('input[name="option"]');
                resolve({
                    confirmed: dialog.returnValue === 'confirm',
                    optionChecked: !!checkbox?.checked,
                });
                dialog.remove();
            });
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ConfirmService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ConfirmService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ConfirmService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root',
                }]
        }] });

class CollectionTree {
    #confirm = inject(ConfirmService);
    #translate = inject(TranslateService);
    #env = inject(EnvironmentService);
    #host = inject(ElementRef);
    nodes = input.required(...(ngDevMode ? [{ debugName: "nodes" }] : /* istanbul ignore next */ []));
    editable = input(false, { ...(ngDevMode ? { debugName: "editable" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    selectedId = model(undefined, ...(ngDevMode ? [{ debugName: "selectedId" }] : /* istanbul ignore next */ []));
    labels = input({}, ...(ngDevMode ? [{ debugName: "labels" }] : /* istanbul ignore next */ []));
    addRequest = output();
    renameRequest = output();
    deleteRequest = output();
    addIcon = PlusIcon;
    deleteIcon = Trash2Icon;
    chevronDownIcon = ChevronDownIcon;
    chevronRightIcon = ChevronRightIcon;
    expanded = signal(new Set(), ...(ngDevMode ? [{ debugName: "expanded" }] : /* istanbul ignore next */ []));
    activeId = signal(undefined, ...(ngDevMode ? [{ debugName: "activeId" }] : /* istanbul ignore next */ []));
    menuOpenFor = signal(undefined, ...(ngDevMode ? [{ debugName: "menuOpenFor" }] : /* istanbul ignore next */ []));
    /**
     * When set (via {@link editNode}), the next render focuses and selects the
     * name input for that node id, then clears this signal. Used to start
     * inline editing right after the consumer creates a new node.
     */
    pendingEditId = signal(undefined, ...(ngDevMode ? [{ debugName: "pendingEditId" }] : /* istanbul ignore next */ []));
    rowEls = viewChildren('row', ...(ngDevMode ? [{ debugName: "rowEls" }] : /* istanbul ignore next */ []));
    /** Row (node id) the hover highlight sits on, or undefined. */
    highlightId = signal(undefined, ...(ngDevMode ? [{ debugName: "highlightId" }] : /* istanbul ignore next */ []));
    /** Whether the keyboard (not the pointer) put the highlight where it is. */
    highlightByKeyboard = signal(false, ...(ngDevMode ? [{ debugName: "highlightByKeyboard" }] : /* istanbul ignore next */ []));
    highlight = viewChild.required('highlight');
    /**
     * Rows were added, removed, expanded or collapsed: put the highlight back on
     * its row in place (no travel), or drop it when the row is gone.
     */
    #highlightRowsEffect = afterRenderEffect(() => {
        this.flat();
        untracked(() => {
            const id = this.highlightId();
            if (id === undefined)
                return;
            if (this.#findRowEl(id))
                this.#placeHighlight(id, true);
            else
                this.hideHighlight();
        });
    });
    #prevFlat = [];
    /**
     * The active (tabbable) row went away, deleted or hidden by a collapse: move
     * it to the nearest visible ancestor, else to the row now at its place, so
     * the tree stays reachable with Tab.
     */
    #activeRowEffect = effect(() => {
        const flat = this.flat();
        untracked(() => {
            const prevFlat = this.#prevFlat;
            this.#prevFlat = flat;
            const id = this.activeId();
            if (id === undefined || flat.some((f) => f.node.id === id))
                return;
            const visible = new Set(flat.map((f) => f.node.id));
            let next = this.#ancestors(id).find((a) => visible.has(a));
            if (!next) {
                const prevIdx = Math.max(prevFlat.findIndex((f) => f.node.id === id), 0);
                next = flat[Math.min(prevIdx, flat.length - 1)]?.node.id;
            }
            this.activeId.set(next);
        });
    }, ...(ngDevMode ? [{ debugName: "#activeRowEffect" }] : /* istanbul ignore next */ []));
    #pendingEditEffect = effect(() => {
        const pending = this.pendingEditId();
        const rows = this.rowEls();
        if (!pending)
            return;
        const row = rows.find((r) => r.nativeElement.dataset['id'] === pending);
        if (!row)
            return;
        untracked(() => {
            const input = row.nativeElement.querySelector('input.name-input');
            if (input) {
                input.focus();
                input.select();
            }
            this.pendingEditId.set(undefined);
        });
    }, ...(ngDevMode ? [{ debugName: "#pendingEditEffect" }] : /* istanbul ignore next */ []));
    /**
     * Reveals the selected node when `selectedId` is set (e.g. a consumer opening
     * the tree with an existing value): expands its ancestor chain so the
     * highlighted row is visible, then scrolls it into view. A no-op when the
     * node is already visible, so it doesn't interfere with normal clicks.
     */
    #revealSelectedEffect = effect(() => {
        const id = this.selectedId();
        const all = this.nodes();
        if (!id)
            return;
        untracked(() => {
            const byId = new Map(all.map((n) => [n.id, n]));
            const next = new Set(this.expanded());
            let changed = false;
            let cursor = byId.get(id)?.parentId;
            while (cursor && !next.has(cursor)) {
                next.add(cursor);
                changed = true;
                cursor = byId.get(cursor)?.parentId;
            }
            if (changed)
                this.expanded.set(next);
            queueMicrotask(() => this.#findRowEl(id)?.scrollIntoView({ block: 'nearest' }));
        });
    }, ...(ngDevMode ? [{ debugName: "#revealSelectedEffect" }] : /* istanbul ignore next */ []));
    flat = computed(() => {
        const all = this.nodes();
        const byParent = new Map();
        for (const n of all) {
            const list = byParent.get(n.parentId) ?? [];
            list.push(n);
            byParent.set(n.parentId, list);
        }
        for (const list of byParent.values()) {
            list.sort((a, b) => a.name.localeCompare(b.name));
        }
        const exp = this.expanded();
        const out = [];
        const walk = (parentId, depth) => {
            const children = byParent.get(parentId) ?? [];
            for (const c of children) {
                const grand = byParent.get(c.id) ?? [];
                const isExpanded = exp.has(c.id);
                out.push({
                    node: c,
                    depth,
                    hasChildren: grand.length > 0,
                    expanded: isExpanded,
                });
                if (isExpanded)
                    walk(c.id, depth + 1);
            }
        };
        walk(undefined, 0);
        return out;
    }, ...(ngDevMode ? [{ debugName: "flat" }] : /* istanbul ignore next */ []));
    /** Imperative API: focus a row's name input so the user can rename it. */
    editNode(id) {
        // Expand all ancestors so the node is visible.
        const next = new Set(this.expanded());
        for (const a of this.#ancestors(id))
            next.add(a);
        this.expanded.set(next);
        this.activeId.set(id);
        this.pendingEditId.set(id);
    }
    /**
     * Ancestor ids of a node, nearest first. Stops at a repeated id, so a cyclic
     * `parentId` chain in the data cannot hang the tree.
     */
    #ancestors(id) {
        const byId = new Map(this.nodes().map((n) => [n.id, n]));
        const out = [];
        const seen = new Set([id]);
        let cursor = byId.get(id)?.parentId;
        while (cursor && !seen.has(cursor)) {
            seen.add(cursor);
            out.push(cursor);
            cursor = byId.get(cursor)?.parentId;
        }
        return out;
    }
    toggleExpanded(id, event) {
        event?.stopPropagation();
        const next = new Set(this.expanded());
        if (next.has(id))
            next.delete(id);
        else
            next.add(id);
        this.expanded.set(next);
    }
    onRowClick(node) {
        this.activeId.set(node.id);
        if (!this.editable()) {
            this.selectedId.set(node.id);
        }
    }
    onNameClick(node, event) {
        event.stopPropagation();
        this.activeId.set(node.id);
        if (!this.editable()) {
            this.selectedId.set(node.id);
        }
    }
    onAddChild(parentId, event) {
        event.stopPropagation();
        // Auto-expand the parent so the new child is visible.
        const next = new Set(this.expanded());
        next.add(parentId);
        this.expanded.set(next);
        this.addRequest.emit({ parentId });
    }
    async onDeleteClick(node) {
        const l = this.labels();
        const message = l.deleteMessage
            ? l.deleteMessage.replace('{{name}}', node.name)
            : this.#translate.instant(_('omm.ui.collection-tree.delete-message'), { name: node.name });
        const ok = await this.#confirm.confirmDestructive(message, l.delete ?? this.#translate.instant('omm.ui.collection-tree.delete'), { title: l.deleteTitle });
        if (!ok)
            return;
        this.deleteRequest.emit({ id: node.id });
    }
    onNameInputCommit(node, event) {
        const input = event.target;
        const value = input.value.trim();
        if (!value || value === node.name) {
            input.value = node.name;
            return;
        }
        this.renameRequest.emit({ id: node.id, name: value });
    }
    onNameInputKeydown(node, event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            event.target.blur();
        }
        else if (event.key === 'Escape') {
            event.preventDefault();
            event.target.value = node.name;
            event.target.blur();
        }
    }
    onNameInputFocus(id) {
        this.activeId.set(id);
        if (this.pendingEditId() === id) {
            this.pendingEditId.set(undefined);
        }
    }
    onHostKeydown(event) {
        const flat = this.flat();
        if (!flat.length)
            return;
        const target = event.target;
        // Act on the row that has focus (a row, or its name button/input), which
        // can differ from activeId when its button was reached with Tab.
        const currentId = this.#rowIdOf(target) ?? this.activeId() ?? flat[0].node.id;
        const idx = flat.findIndex((f) => f.node.id === currentId);
        if (idx < 0)
            return;
        const current = flat[idx];
        const inInput = target.tagName === 'INPUT';
        switch (event.key) {
            case 'ArrowDown': {
                event.preventDefault();
                const next = flat[Math.min(idx + 1, flat.length - 1)];
                this.#focusRow(next.node.id, inInput);
                break;
            }
            case 'ArrowUp': {
                event.preventDefault();
                const next = flat[Math.max(idx - 1, 0)];
                this.#focusRow(next.node.id, inInput);
                break;
            }
            case 'Home': {
                event.preventDefault();
                this.#focusRow(flat[0].node.id, inInput);
                break;
            }
            case 'End': {
                event.preventDefault();
                this.#focusRow(flat[flat.length - 1].node.id, inInput);
                break;
            }
            case 'ArrowRight': {
                if (inInput)
                    return; // let cursor move
                if (current.hasChildren && !current.expanded) {
                    event.preventDefault();
                    this.toggleExpanded(current.node.id);
                }
                else if (current.hasChildren && current.expanded) {
                    event.preventDefault();
                    const child = flat[idx + 1];
                    if (child)
                        this.#focusRow(child.node.id, false);
                }
                break;
            }
            case 'ArrowLeft': {
                if (inInput)
                    return;
                if (current.expanded) {
                    event.preventDefault();
                    this.toggleExpanded(current.node.id);
                }
                else if (current.node.parentId) {
                    event.preventDefault();
                    this.#focusRow(current.node.parentId, false);
                }
                break;
            }
            case 'Enter': {
                if (inInput)
                    return; // handled by input keydown
                event.preventDefault();
                if (this.editable()) {
                    this.#focusInputFor(current.node.id);
                }
                else {
                    this.selectedId.set(current.node.id);
                }
                break;
            }
            case ' ': {
                if (inInput)
                    return;
                if (!this.editable()) {
                    event.preventDefault();
                    this.selectedId.set(current.node.id);
                }
                break;
            }
            case 'F2': {
                if (this.editable()) {
                    event.preventDefault();
                    this.#focusInputFor(current.node.id);
                }
                break;
            }
            case 'Delete': {
                if (inInput)
                    return;
                if (this.editable()) {
                    event.preventDefault();
                    void this.onDeleteClick(current.node);
                }
                break;
            }
            // Keyboard path for the row's "add child" button (aria-keyshortcuts).
            case 'Insert':
            case '+': {
                if (inInput)
                    return;
                if (this.editable()) {
                    event.preventDefault();
                    this.onAddChild(current.node.id, event);
                }
                break;
            }
        }
    }
    /**
     * Pointer moved onto something inside the tree: move the hover highlight to
     * the row it belongs to. Its edges transition on different springs depending
     * on the direction (scss), which makes it stretch between rows, as in
     * omm-list and omm-select. Touch has no hover, so it is left out.
     */
    onPointerOver(event) {
        if (event.pointerType === 'touch' || this.#env.isTouch())
            return;
        const id = this.#rowIdOf(event.target);
        if (id === undefined) {
            this.hideHighlight();
            return;
        }
        this.highlightByKeyboard.set(false);
        this.#moveHighlightTo(id);
    }
    /**
     * A row, or its name input in editable mode, got keyboard focus: the
     * highlight travels there too. A row focused by a click isn't
     * :focus-visible, so the pointer keeps the say for mouse users.
     */
    onFocusIn(event) {
        const target = event.target;
        // Whatever in a row got focus (e.g. its name button via Tab), that row is
        // now the active one.
        const focusedRow = this.#rowIdOf(target);
        if (focusedRow !== undefined && focusedRow !== this.activeId())
            this.activeId.set(focusedRow);
        const isRow = target.getAttribute('role') === 'treeitem';
        if (!isRow && !target.classList.contains('name-input'))
            return;
        if (isRow && !this.#isFocusVisible(target))
            return;
        const id = this.#rowIdOf(target);
        if (id === undefined)
            return;
        this.highlightByKeyboard.set(true);
        this.#moveHighlightTo(id);
    }
    /** Focus left the tree: drop a keyboard highlight, but not one under the pointer. */
    onFocusOut(event) {
        const next = event.relatedTarget;
        if (next && this.#host.nativeElement.contains(next))
            return;
        if (this.highlightByKeyboard())
            this.hideHighlight();
    }
    hideHighlight() {
        this.highlightId.set(undefined);
    }
    #rowIdOf(target) {
        const row = target?.closest?.('[role="treeitem"]');
        return row?.dataset['id'];
    }
    #isFocusVisible(el) {
        try {
            return el.matches(':focus-visible');
        }
        catch {
            return false; // engines without :focus-visible
        }
    }
    #moveHighlightTo(id) {
        if (id === this.highlightId())
            return;
        this.#placeHighlight(id, this.highlightId() === undefined);
        this.highlightId.set(id);
    }
    /**
     * Places the highlight over a row, in the host's content coordinates so it
     * scrolls along when the host is the scroll container. `instant` skips the
     * travel: coming in from outside the tree, or re-placing after rows changed.
     */
    #placeHighlight(id, instant) {
        const el = this.#findRowEl(id);
        if (!el)
            return;
        const hl = this.highlight().nativeElement;
        const host = this.#host.nativeElement;
        const c = host.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        const top = r.top - c.top - host.clientTop + host.scrollTop;
        const left = r.left - c.left - host.clientLeft + host.scrollLeft;
        const prevTop = parseFloat(hl.style.getPropertyValue('--hl-top')) || 0;
        const prevLeft = parseFloat(hl.style.getPropertyValue('--hl-left')) || 0;
        hl.dataset['dirY'] = top >= prevTop ? 'down' : 'up';
        hl.dataset['dirX'] = left >= prevLeft ? 'right' : 'left';
        if (instant)
            hl.classList.add('tree-highlight--instant');
        hl.style.setProperty('--hl-top', `${top}px`);
        hl.style.setProperty('--hl-bottom', `${top + r.height}px`);
        hl.style.setProperty('--hl-left', `${left}px`);
        hl.style.setProperty('--hl-right', `${left + r.width}px`);
        // The springs overshoot: never reach past the content (scss).
        hl.style.setProperty('--hl-max-bottom', `${host.scrollHeight}px`);
        hl.style.setProperty('--hl-max-right', `${host.scrollWidth}px`);
        if (instant) {
            hl.getBoundingClientRect(); // apply the new place before transitions come back
            hl.classList.remove('tree-highlight--instant');
        }
    }
    #focusRow(id, intoInput) {
        this.activeId.set(id);
        queueMicrotask(() => {
            const row = this.#findRowEl(id);
            if (!row)
                return;
            if (intoInput && this.editable()) {
                const input = row.querySelector('input.name-input');
                input?.focus();
                input?.select();
            }
            else {
                row.focus();
            }
        });
    }
    #focusInputFor(id) {
        const row = this.#findRowEl(id);
        const input = row?.querySelector('input.name-input');
        input?.focus();
        input?.select();
    }
    #findRowEl(id) {
        for (const ref of this.rowEls()) {
            if (ref.nativeElement.dataset['id'] === id)
                return ref.nativeElement;
        }
        return undefined;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: CollectionTree, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: CollectionTree, isStandalone: true, selector: "omm-collection-tree", inputs: { nodes: { classPropertyName: "nodes", publicName: "nodes", isSignal: true, isRequired: true, transformFunction: null }, editable: { classPropertyName: "editable", publicName: "editable", isSignal: true, isRequired: false, transformFunction: null }, selectedId: { classPropertyName: "selectedId", publicName: "selectedId", isSignal: true, isRequired: false, transformFunction: null }, labels: { classPropertyName: "labels", publicName: "labels", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { selectedId: "selectedIdChange", addRequest: "addRequest", renameRequest: "renameRequest", deleteRequest: "deleteRequest" }, host: { attributes: { "role": "tree" }, listeners: { "keydown": "onHostKeydown($event)", "pointerover": "onPointerOver($event)", "pointerleave": "hideHighlight()", "focusin": "onFocusIn($event)", "focusout": "onFocusOut($event)" } }, viewQueries: [{ propertyName: "rowEls", predicate: ["row"], descendants: true, isSignal: true }, { propertyName: "highlight", first: true, predicate: ["highlight"], descendants: true, isSignal: true }], ngImport: i0, template: "@let activeId_ = activeId() ?? flat()[0]?.node?.id;\r\n@let selectedId_ = selectedId();\r\n@let isEditable = editable();\r\n@let lbls = labels();\r\n\r\n<!-- Hover background shared by all rows: it stretches from row to row, like omm-list (see scss). -->\r\n<div #highlight class=\"tree-highlight\" [class.tree-highlight--visible]=\"highlightId() !== undefined\"\r\n    aria-hidden=\"true\"></div>\r\n<ul class=\"tree\" [class.tree--kb-highlight]=\"highlightByKeyboard() && highlightId() !== undefined\">\r\n    @for (item of flat(); track item.node.id) {\r\n    <li #row class=\"row\" role=\"treeitem\" [attr.data-id]=\"item.node.id\" [attr.aria-level]=\"item.depth + 1\"\r\n        [attr.aria-expanded]=\"item.hasChildren ? item.expanded : null\"\r\n        [attr.aria-selected]=\"!isEditable ? selectedId_ === item.node.id : null\"\r\n        [attr.tabindex]=\"item.node.id === activeId_ ? 0 : -1\" [style.--depth]=\"item.depth\"\r\n        [attr.aria-keyshortcuts]=\"isEditable ? 'Insert Delete F2' : null\"\r\n        (click)=\"onRowClick(item.node)\">\r\n\r\n        <span class=\"indent\"></span>\r\n\r\n        @if (item.hasChildren) {\r\n            <span class=\"twisty\">\r\n                <button type=\"button\" class=\"icon\" tabindex=\"-1\" (click)=\"toggleExpanded(item.node.id, $event)\"\r\n                [attr.aria-label]=\"(item.expanded ? 'omm.ui.collection-tree.collapse' : 'omm.ui.collection-tree.expand') | translate\">\r\n                <lucide-icon [img]=\"item.expanded ? chevronDownIcon : chevronRightIcon\"></lucide-icon>\r\n            </button>\r\n        </span>\r\n        } @else {\r\n        <span class=\"twisty placeholder\"></span>\r\n        }\r\n\r\n        @if (isEditable) {\r\n        <input type=\"text\" class=\"name-input\" [value]=\"item.node.name\" (click)=\"onNameClick(item.node, $event)\"\r\n            (focus)=\"onNameInputFocus(item.node.id)\" (blur)=\"onNameInputCommit(item.node, $event)\"\r\n            (keydown)=\"onNameInputKeydown(item.node, $event)\" />\r\n        } @else {\r\n        <button type=\"button\" class=\"name-button\" (click)=\"onNameClick(item.node, $event)\">\r\n            {{ item.node.name }}\r\n        </button>\r\n        }\r\n\r\n        @if (isEditable) {\r\n        <span class=\"actions\">\r\n            <button type=\"button\" class=\"icon\" tabindex=\"-1\" (click)=\"onAddChild(item.node.id, $event)\"\r\n                [attr.aria-label]=\"lbls.addChild ?? ('omm.ui.collection-tree.add-child' | translate)\">\r\n                <lucide-icon [img]=\"addIcon\"></lucide-icon>\r\n            </button>\r\n            <button type=\"button\" class=\"icon\" tabindex=\"-1\" (click)=\"onDeleteClick(item.node)\"\r\n                [attr.aria-label]=\"lbls.delete ?? ('omm.ui.collection-tree.delete' | translate)\">\r\n                <lucide-icon [img]=\"deleteIcon\"></lucide-icon>\r\n            </button>\r\n        </span>\r\n        }\r\n    </li>\r\n    }\r\n</ul>", styles: ["@property --hl-top{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-bottom{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-left{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-right{syntax: \"<length>\"; inherits: false; initial-value: 0px;}:host{--tree-fade: var(--omm-spring-400-34);--tree-lead: var(--omm-spring-620-36);--tree-trail: var(--omm-spring-200-20);display:block;position:relative}@media(prefers-reduced-motion:reduce){:host{--tree-lead: .12s ease-out;--tree-trail: .12s ease-out}}.tree-highlight{--_top: max(0px, var(--hl-top));--_left: max(0px, var(--hl-left));position:absolute;top:var(--_top);left:var(--_left);height:max(0px,min(var(--hl-bottom),var(--hl-max-bottom, 1000000px)) - var(--_top));width:max(0px,min(var(--hl-right),var(--hl-max-right, 1000000px)) - var(--_left));border-radius:var(--omm-corner-xs);background-color:var(--omm-active-background);display:none;opacity:0;pointer-events:none;--t-top: var(--tree-trail);--t-bottom: var(--tree-lead);--t-left: var(--tree-trail);--t-right: var(--tree-lead);transition:opacity var(--tree-fade),display var(--tree-fade) allow-discrete,--hl-top var(--t-top),--hl-bottom var(--t-bottom),--hl-left var(--t-left),--hl-right var(--t-right)}.tree-highlight[data-dir-y=up]{--t-top: var(--tree-lead);--t-bottom: var(--tree-trail)}.tree-highlight[data-dir-x=left]{--t-left: var(--tree-lead);--t-right: var(--tree-trail)}.tree-highlight.tree-highlight--visible{display:block;opacity:1}@starting-style{.tree-highlight.tree-highlight--visible{opacity:0}}.tree-highlight.tree-highlight--instant{transition:opacity var(--tree-fade),display var(--tree-fade) allow-discrete}.tree{position:relative;list-style:none;margin:0;padding:var(--omm-spacing-s)}.tree:not(.tree--kb-highlight) .row:focus-visible{outline:1.5px solid color-mix(in srgb,var(--omm-accent) 55%,transparent);outline-offset:-1.5px}.row{display:flex;align-items:center;gap:var(--omm-spacing-xs);padding:var(--omm-spacing-xs) 0;border-radius:var(--omm-corner-xs);outline:0;cursor:default;transition:background-color .2s ease-in-out}.row[aria-selected=true]{background-color:var(--omm-selected-background);color:var(--omm-accent)}.indent{flex:0 0 auto;width:calc(var(--depth, 0) * 1rem)}.twisty{--twisty-padding: calc(var(--omm-spacing-xs));--twisty-icon-size: var(--omm-icon-size-md);--twisty-size: calc(var(--twisty-icon-size) + (var(--twisty-padding) * 2));flex:0 0 auto;width:var(--twisty-size);height:var(--twisty-size);display:inline-flex;align-items:center;justify-content:center}.twisty lucide-icon{--omm-icon-size: var(--omm-icon-size-md)}.twisty>button{padding:var(--twisty-padding)}.name-input{flex:1 1 auto;min-width:0;border:1px solid transparent;background:transparent;padding:.1rem .35rem;align-self:stretch;border-radius:var(--omm-input-corner);font:inherit;color:inherit}.name-input:hover:not(:focus){border-color:var(--omm-input-outline)}.name-input:focus,.name-input:focus-visible{border-color:var(--omm-text);background-color:var(--omm-input)}.name-button{flex:1 1 auto;text-align:left;background:transparent;border:0;padding:var(--omm-spacing-xs) var(--omm-spacing-s);color:inherit;font:inherit;cursor:pointer;border-radius:var(--omm-input-corner);min-width:0;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row[aria-selected=true] .name-button{color:var(--omm-accent)}.actions{flex:0 0 auto;display:inline-flex;gap:.1rem;margin-left:auto;opacity:.3;transition:opacity .12s ease-in-out}.actions button.icon{color:var(--omm-text-muted)}.row:hover .actions,.row:focus-within .actions,.row.menu-open .actions{opacity:1}\n"], dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }, { kind: "pipe", type: TranslatePipe, name: "translate" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: CollectionTree, decorators: [{
            type: Component,
            args: [{ selector: 'omm-collection-tree', imports: [FormsModule, LucideAngularModule, TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush, host: {
                        role: 'tree',
                        '(keydown)': 'onHostKeydown($event)',
                        '(pointerover)': 'onPointerOver($event)',
                        '(pointerleave)': 'hideHighlight()',
                        '(focusin)': 'onFocusIn($event)',
                        '(focusout)': 'onFocusOut($event)',
                    }, template: "@let activeId_ = activeId() ?? flat()[0]?.node?.id;\r\n@let selectedId_ = selectedId();\r\n@let isEditable = editable();\r\n@let lbls = labels();\r\n\r\n<!-- Hover background shared by all rows: it stretches from row to row, like omm-list (see scss). -->\r\n<div #highlight class=\"tree-highlight\" [class.tree-highlight--visible]=\"highlightId() !== undefined\"\r\n    aria-hidden=\"true\"></div>\r\n<ul class=\"tree\" [class.tree--kb-highlight]=\"highlightByKeyboard() && highlightId() !== undefined\">\r\n    @for (item of flat(); track item.node.id) {\r\n    <li #row class=\"row\" role=\"treeitem\" [attr.data-id]=\"item.node.id\" [attr.aria-level]=\"item.depth + 1\"\r\n        [attr.aria-expanded]=\"item.hasChildren ? item.expanded : null\"\r\n        [attr.aria-selected]=\"!isEditable ? selectedId_ === item.node.id : null\"\r\n        [attr.tabindex]=\"item.node.id === activeId_ ? 0 : -1\" [style.--depth]=\"item.depth\"\r\n        [attr.aria-keyshortcuts]=\"isEditable ? 'Insert Delete F2' : null\"\r\n        (click)=\"onRowClick(item.node)\">\r\n\r\n        <span class=\"indent\"></span>\r\n\r\n        @if (item.hasChildren) {\r\n            <span class=\"twisty\">\r\n                <button type=\"button\" class=\"icon\" tabindex=\"-1\" (click)=\"toggleExpanded(item.node.id, $event)\"\r\n                [attr.aria-label]=\"(item.expanded ? 'omm.ui.collection-tree.collapse' : 'omm.ui.collection-tree.expand') | translate\">\r\n                <lucide-icon [img]=\"item.expanded ? chevronDownIcon : chevronRightIcon\"></lucide-icon>\r\n            </button>\r\n        </span>\r\n        } @else {\r\n        <span class=\"twisty placeholder\"></span>\r\n        }\r\n\r\n        @if (isEditable) {\r\n        <input type=\"text\" class=\"name-input\" [value]=\"item.node.name\" (click)=\"onNameClick(item.node, $event)\"\r\n            (focus)=\"onNameInputFocus(item.node.id)\" (blur)=\"onNameInputCommit(item.node, $event)\"\r\n            (keydown)=\"onNameInputKeydown(item.node, $event)\" />\r\n        } @else {\r\n        <button type=\"button\" class=\"name-button\" (click)=\"onNameClick(item.node, $event)\">\r\n            {{ item.node.name }}\r\n        </button>\r\n        }\r\n\r\n        @if (isEditable) {\r\n        <span class=\"actions\">\r\n            <button type=\"button\" class=\"icon\" tabindex=\"-1\" (click)=\"onAddChild(item.node.id, $event)\"\r\n                [attr.aria-label]=\"lbls.addChild ?? ('omm.ui.collection-tree.add-child' | translate)\">\r\n                <lucide-icon [img]=\"addIcon\"></lucide-icon>\r\n            </button>\r\n            <button type=\"button\" class=\"icon\" tabindex=\"-1\" (click)=\"onDeleteClick(item.node)\"\r\n                [attr.aria-label]=\"lbls.delete ?? ('omm.ui.collection-tree.delete' | translate)\">\r\n                <lucide-icon [img]=\"deleteIcon\"></lucide-icon>\r\n            </button>\r\n        </span>\r\n        }\r\n    </li>\r\n    }\r\n</ul>", styles: ["@property --hl-top{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-bottom{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-left{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --hl-right{syntax: \"<length>\"; inherits: false; initial-value: 0px;}:host{--tree-fade: var(--omm-spring-400-34);--tree-lead: var(--omm-spring-620-36);--tree-trail: var(--omm-spring-200-20);display:block;position:relative}@media(prefers-reduced-motion:reduce){:host{--tree-lead: .12s ease-out;--tree-trail: .12s ease-out}}.tree-highlight{--_top: max(0px, var(--hl-top));--_left: max(0px, var(--hl-left));position:absolute;top:var(--_top);left:var(--_left);height:max(0px,min(var(--hl-bottom),var(--hl-max-bottom, 1000000px)) - var(--_top));width:max(0px,min(var(--hl-right),var(--hl-max-right, 1000000px)) - var(--_left));border-radius:var(--omm-corner-xs);background-color:var(--omm-active-background);display:none;opacity:0;pointer-events:none;--t-top: var(--tree-trail);--t-bottom: var(--tree-lead);--t-left: var(--tree-trail);--t-right: var(--tree-lead);transition:opacity var(--tree-fade),display var(--tree-fade) allow-discrete,--hl-top var(--t-top),--hl-bottom var(--t-bottom),--hl-left var(--t-left),--hl-right var(--t-right)}.tree-highlight[data-dir-y=up]{--t-top: var(--tree-lead);--t-bottom: var(--tree-trail)}.tree-highlight[data-dir-x=left]{--t-left: var(--tree-lead);--t-right: var(--tree-trail)}.tree-highlight.tree-highlight--visible{display:block;opacity:1}@starting-style{.tree-highlight.tree-highlight--visible{opacity:0}}.tree-highlight.tree-highlight--instant{transition:opacity var(--tree-fade),display var(--tree-fade) allow-discrete}.tree{position:relative;list-style:none;margin:0;padding:var(--omm-spacing-s)}.tree:not(.tree--kb-highlight) .row:focus-visible{outline:1.5px solid color-mix(in srgb,var(--omm-accent) 55%,transparent);outline-offset:-1.5px}.row{display:flex;align-items:center;gap:var(--omm-spacing-xs);padding:var(--omm-spacing-xs) 0;border-radius:var(--omm-corner-xs);outline:0;cursor:default;transition:background-color .2s ease-in-out}.row[aria-selected=true]{background-color:var(--omm-selected-background);color:var(--omm-accent)}.indent{flex:0 0 auto;width:calc(var(--depth, 0) * 1rem)}.twisty{--twisty-padding: calc(var(--omm-spacing-xs));--twisty-icon-size: var(--omm-icon-size-md);--twisty-size: calc(var(--twisty-icon-size) + (var(--twisty-padding) * 2));flex:0 0 auto;width:var(--twisty-size);height:var(--twisty-size);display:inline-flex;align-items:center;justify-content:center}.twisty lucide-icon{--omm-icon-size: var(--omm-icon-size-md)}.twisty>button{padding:var(--twisty-padding)}.name-input{flex:1 1 auto;min-width:0;border:1px solid transparent;background:transparent;padding:.1rem .35rem;align-self:stretch;border-radius:var(--omm-input-corner);font:inherit;color:inherit}.name-input:hover:not(:focus){border-color:var(--omm-input-outline)}.name-input:focus,.name-input:focus-visible{border-color:var(--omm-text);background-color:var(--omm-input)}.name-button{flex:1 1 auto;text-align:left;background:transparent;border:0;padding:var(--omm-spacing-xs) var(--omm-spacing-s);color:inherit;font:inherit;cursor:pointer;border-radius:var(--omm-input-corner);min-width:0;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row[aria-selected=true] .name-button{color:var(--omm-accent)}.actions{flex:0 0 auto;display:inline-flex;gap:.1rem;margin-left:auto;opacity:.3;transition:opacity .12s ease-in-out}.actions button.icon{color:var(--omm-text-muted)}.row:hover .actions,.row:focus-within .actions,.row.menu-open .actions{opacity:1}\n"] }]
        }], propDecorators: { nodes: [{ type: i0.Input, args: [{ isSignal: true, alias: "nodes", required: true }] }], editable: [{ type: i0.Input, args: [{ isSignal: true, alias: "editable", required: false }] }], selectedId: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedId", required: false }] }, { type: i0.Output, args: ["selectedIdChange"] }], labels: [{ type: i0.Input, args: [{ isSignal: true, alias: "labels", required: false }] }], addRequest: [{ type: i0.Output, args: ["addRequest"] }], renameRequest: [{ type: i0.Output, args: ["renameRequest"] }], deleteRequest: [{ type: i0.Output, args: ["deleteRequest"] }], rowEls: [{ type: i0.ViewChildren, args: ['row', { isSignal: true }] }], highlight: [{ type: i0.ViewChild, args: ['highlight', { isSignal: true }] }] } });

class TagsInput {
    disabled = signal(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    allTags = input.required(...(ngDevMode ? [{ debugName: "allTags" }] : /* istanbul ignore next */ []));
    tagRemoveIcon = XIcon;
    options = viewChildren(Option, ...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    query = signal('', ...(ngDevMode ? [{ debugName: "query" }] : /* istanbul ignore next */ []));
    tags = signal([], ...(ngDevMode ? [{ debugName: "tags" }] : /* istanbul ignore next */ []));
    /**
     * True once the user has added or removed a tag; chips then pop in and shrink
     * away. A value written by the form (load, reset) clears it, so those chips
     * just appear.
     */
    userEdit = signal(false, ...(ngDevMode ? [{ debugName: "userEdit" }] : /* istanbul ignore next */ []));
    tagSuggestions = computed(() => this.allTags().filter((t) => !this.tags().includes(t) && t.toLowerCase().indexOf(this.query().toLowerCase()) !== -1), ...(ngDevMode ? [{ debugName: "tagSuggestions" }] : /* istanbul ignore next */ []));
    // -------- CVA --------
    #onChange = () => { };
    #onTouched = () => { };
    writeValue(value) {
        this.userEdit.set(false);
        this.tags.set(value || []);
    }
    registerOnChange(fn) {
        this.#onChange = fn;
    }
    registerOnTouched(fn) {
        this.#onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled.set(isDisabled);
    }
    onBlur() {
        if (this.query()) {
            this.addTag(this.query());
        }
        this.#onTouched();
    }
    onEnter(evt) {
        evt.preventDefault();
        // stopPropagation keeps the keydown from bubbling to ngCombobox's host handler,
        // which would otherwise run select({commit: true}) and write the picked tag's
        // label back into the input, overwriting our just-cleared query.
        evt.stopPropagation();
        const activeOption = this.options().find(o => o.active());
        if (activeOption) {
            this.addTag(activeOption.value());
        }
        else if (this.query()) {
            this.addTag(this.query());
        }
    }
    addTag(tag) {
        if (tag && !this.tags().includes(tag)) {
            this.userEdit.set(true);
            this.tags.set([...this.tags(), tag]);
            this.#emitChange();
        }
        this.query.set('');
    }
    removeTag(index) {
        this.userEdit.set(true);
        this.tags.set(this.tags().filter((_, i) => i !== index));
        this.#emitChange();
    }
    onBackspace() {
        if (this.query().length === 0 && this.tags().length > 0) {
            this.userEdit.set(true);
            this.tags.set([...this.tags().slice(0, -1)]);
            this.#emitChange();
        }
    }
    #emitChange() {
        this.#onChange([...this.tags()]);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: TagsInput, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: TagsInput, isStandalone: true, selector: "omm-tags-input", inputs: { allTags: { classPropertyName: "allTags", publicName: "allTags", isSignal: true, isRequired: true, transformFunction: null } }, host: { classAttribute: "omm-input" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => TagsInput),
                multi: true,
            },
        ], viewQueries: [{ propertyName: "options", predicate: Option, descendants: true, isSignal: true }], ngImport: i0, template: "<!-- autocomplete input for picking or adding new tags -->\r\n<div ngCombobox focusMode=\"manual\">\r\n  <div class=\"autocomplete\">\r\n    <!-- input is first in DOM so a wrapping <label> binds to it, not to the first tag's remove button -->\r\n    <input #origin (blur)=\"onBlur()\" (keydown.backspace)=\"onBackspace()\"\r\n      [placeholder]=\"'omm.ui.tags-input.input.placeholder'|translate\" (keydown.enter)=\"onEnter($event)\"\r\n      [(value)]=\"query\" [disabled]=\"disabled()\" aria-label=\"Add tags\" enterkeyhint=\"done\" ngComboboxInput />\r\n    <!-- tags are unique (addTag refuses duplicates), so track by value: a removed chip leaves, not the last one -->\r\n    @for (tag of tags(); track tag) {\r\n    <!-- the slot grows / shrinks (width, clipped); the inner .tag is the chip itself -->\r\n    <span class=\"tag-slot\" [animate.enter]=\"userEdit() ? 'tag--entering' : ''\"\r\n      [animate.leave]=\"userEdit() ? 'tag--leaving' : ''\">\r\n      <span class=\"tag\">\r\n        {{tag}}\r\n        <button type=\"button\" tabindex=\"-1\" class=\"icon remove compact\" (click)=\"removeTag($index)\"\r\n          [attr.aria-label]=\"'omm.ui.tags-input.tag.chip.aria-label.remove' | translate: ({tag})\">\r\n          <lucide-icon aria-hidden=\"true\" data-size=\"sm\" [img]=\"tagRemoveIcon\"></lucide-icon>\r\n        </button>\r\n      </span>\r\n    </span>\r\n    }\r\n  </div>\r\n  <ng-template ngComboboxPopupContainer>\r\n    <ng-template [cdkConnectedOverlay]=\"{origin, usePopover: 'inline', matchWidth: true}\"\r\n      [cdkConnectedOverlayOpen]=\"true\">\r\n      @if (tagSuggestions().length > 0) {\r\n      <div class=\"popup\">\r\n        <div ngListbox>\r\n          @for (tag of tagSuggestions(); track $index) {\r\n          <!-- stopPropagation prevents ngCombobox's host click handler from running commit(),\r\n               which would otherwise overwrite our just-cleared query via the [(value)] model -->\r\n          <div ngOption [value]=\"tag\" [label]=\"tag\" (pointerdown)=\"$event.preventDefault()\"\r\n            (click)=\"addTag(tag); $event.stopPropagation()\">\r\n            <span class=\"option-label\">{{ tag }}</span>\r\n          </div>\r\n          }\r\n        </div>\r\n      </div>\r\n      }\r\n    </ng-template>\r\n  </ng-template>\r\n</div>", styles: [":host{interpolate-size:allow-keywords}:host .autocomplete{--tags-gap: 2px;display:flex;flex-flow:row wrap;align-items:center;gap:var(--tags-gap)}:host .autocomplete input{border:0;background-color:transparent;flex:1;order:1}:host .autocomplete input,:host .autocomplete .tag{padding:var(--omm-spacing-xs);line-height:1em}:host .autocomplete .tag-slot{display:inline-flex;overflow:hidden}:host .autocomplete .tag{--tag-border-color: var(--omm-outline);display:inline-flex;flex:none;align-items:center;gap:2px;white-space:nowrap;border:1px solid var(--tag-border-color);border-radius:.25em}:host .autocomplete .tag:focus-within{--tag-border-color: var(--omm-accent)}:host .autocomplete .tag .remove{outline-offset:-2px;cursor:pointer;line-height:1;color:var(--tag-border-color)}:host .autocomplete .tag .remove:not(:hover){background-color:transparent}@media(hover:hover){:host .autocomplete .tag .remove{opacity:0;pointer-events:none}:host .autocomplete .tag:hover .remove,:host .autocomplete .tag:focus-within .remove{opacity:1;pointer-events:auto}}:host .autocomplete .tag--entering{animation:tag-width-in var(--omm-spring-340-26) both,tag-pop-in var(--omm-spring-420-26) both,tag-fade-in var(--omm-spring-300-26) both}:host .autocomplete .tag--leaving{pointer-events:none;animation:tag-width-out var(--omm-spring-340-26-cut450) both,tag-pop-out var(--omm-spring-420-26-cut450) both,tag-fade-out var(--omm-spring-300-26-cut450) both}@media(prefers-reduced-motion:reduce){:host .autocomplete .tag--entering{animation:tag-fade-in var(--omm-spring-300-26) both}:host .autocomplete .tag--leaving{animation:tag-fade-out var(--omm-spring-300-26-cut450) both}}:host [ngCombobox]:has([aria-expanded=false]) .popup{display:none}:host .popup{background-color:var(--omm-pane-surface);border:1px solid var(--omm-pane-surface-outline);border-radius:var(--omm-corner-s);overflow:hidden}:host [ngOption]{padding:var(--omm-spacing-xs) var(--omm-spacing-s);cursor:pointer}:host [ngOption][aria-selected=true]{background-color:var(--omm-selected-background)}:host [ngOption][data-active=true]{background-color:var(--omm-active-background)}@keyframes tag-width-in{0%{width:0;margin-inline-end:calc(-1 * var(--tags-gap))}}@keyframes tag-pop-in{0%{scale:.5}}@keyframes tag-fade-in{0%{opacity:0}}@keyframes tag-width-out{to{width:0;margin-inline-end:calc(-1 * var(--tags-gap))}}@keyframes tag-pop-out{to{scale:.6}}@keyframes tag-fade-out{to{opacity:0}}\n"], dependencies: [{ kind: "ngmodule", type: TranslateModule }, { kind: "directive", type: Combobox, selector: "[ngCombobox]", inputs: ["filterMode", "disabled", "readonly", "firstMatch", "alwaysExpanded"], exportAs: ["ngCombobox"] }, { kind: "directive", type: ComboboxInput, selector: "input[ngComboboxInput]", inputs: ["value"], outputs: ["valueChange"], exportAs: ["ngComboboxInput"] }, { kind: "directive", type: ComboboxPopupContainer, selector: "ng-template[ngComboboxPopupContainer]", exportAs: ["ngComboboxPopupContainer"] }, { kind: "ngmodule", type: LucideAngularModule }, { kind: "component", type: i1.LucideAngularComponent, selector: "lucide-angular, lucide-icon, i-lucide, span-lucide", inputs: ["class", "name", "img", "color", "absoluteStrokeWidth", "size", "strokeWidth"] }, { kind: "directive", type: Listbox, selector: "[ngListbox]", inputs: ["id", "orientation", "multi", "wrap", "softDisabled", "focusMode", "selectionMode", "typeaheadDelay", "disabled", "readonly", "values"], outputs: ["valuesChange"], exportAs: ["ngListbox"] }, { kind: "directive", type: Option, selector: "[ngOption]", inputs: ["id", "value", "disabled", "label"], exportAs: ["ngOption"] }, { kind: "ngmodule", type: OverlayModule }, { kind: "directive", type: i2.CdkConnectedOverlay, selector: "[cdk-connected-overlay], [connected-overlay], [cdkConnectedOverlay]", inputs: ["cdkConnectedOverlayOrigin", "cdkConnectedOverlayPositions", "cdkConnectedOverlayPositionStrategy", "cdkConnectedOverlayOffsetX", "cdkConnectedOverlayOffsetY", "cdkConnectedOverlayWidth", "cdkConnectedOverlayHeight", "cdkConnectedOverlayMinWidth", "cdkConnectedOverlayMinHeight", "cdkConnectedOverlayBackdropClass", "cdkConnectedOverlayPanelClass", "cdkConnectedOverlayViewportMargin", "cdkConnectedOverlayScrollStrategy", "cdkConnectedOverlayOpen", "cdkConnectedOverlayDisableClose", "cdkConnectedOverlayTransformOriginOn", "cdkConnectedOverlayHasBackdrop", "cdkConnectedOverlayLockPosition", "cdkConnectedOverlayFlexibleDimensions", "cdkConnectedOverlayGrowAfterOpen", "cdkConnectedOverlayPush", "cdkConnectedOverlayDisposeOnNavigation", "cdkConnectedOverlayUsePopover", "cdkConnectedOverlayMatchWidth", "cdkConnectedOverlay"], outputs: ["backdropClick", "positionChange", "attach", "detach", "overlayKeydown", "overlayOutsideClick"], exportAs: ["cdkConnectedOverlay"] }, { kind: "pipe", type: i1$1.TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: TagsInput, decorators: [{
            type: Component,
            args: [{ selector: 'omm-tags-input', imports: [
                        TranslateModule,
                        Combobox,
                        ComboboxInput,
                        ComboboxPopupContainer,
                        LucideAngularModule,
                        Listbox,
                        Option,
                        OverlayModule,
                    ], providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => TagsInput),
                            multi: true,
                        },
                    ], host: {
                        class: 'omm-input',
                    }, template: "<!-- autocomplete input for picking or adding new tags -->\r\n<div ngCombobox focusMode=\"manual\">\r\n  <div class=\"autocomplete\">\r\n    <!-- input is first in DOM so a wrapping <label> binds to it, not to the first tag's remove button -->\r\n    <input #origin (blur)=\"onBlur()\" (keydown.backspace)=\"onBackspace()\"\r\n      [placeholder]=\"'omm.ui.tags-input.input.placeholder'|translate\" (keydown.enter)=\"onEnter($event)\"\r\n      [(value)]=\"query\" [disabled]=\"disabled()\" aria-label=\"Add tags\" enterkeyhint=\"done\" ngComboboxInput />\r\n    <!-- tags are unique (addTag refuses duplicates), so track by value: a removed chip leaves, not the last one -->\r\n    @for (tag of tags(); track tag) {\r\n    <!-- the slot grows / shrinks (width, clipped); the inner .tag is the chip itself -->\r\n    <span class=\"tag-slot\" [animate.enter]=\"userEdit() ? 'tag--entering' : ''\"\r\n      [animate.leave]=\"userEdit() ? 'tag--leaving' : ''\">\r\n      <span class=\"tag\">\r\n        {{tag}}\r\n        <button type=\"button\" tabindex=\"-1\" class=\"icon remove compact\" (click)=\"removeTag($index)\"\r\n          [attr.aria-label]=\"'omm.ui.tags-input.tag.chip.aria-label.remove' | translate: ({tag})\">\r\n          <lucide-icon aria-hidden=\"true\" data-size=\"sm\" [img]=\"tagRemoveIcon\"></lucide-icon>\r\n        </button>\r\n      </span>\r\n    </span>\r\n    }\r\n  </div>\r\n  <ng-template ngComboboxPopupContainer>\r\n    <ng-template [cdkConnectedOverlay]=\"{origin, usePopover: 'inline', matchWidth: true}\"\r\n      [cdkConnectedOverlayOpen]=\"true\">\r\n      @if (tagSuggestions().length > 0) {\r\n      <div class=\"popup\">\r\n        <div ngListbox>\r\n          @for (tag of tagSuggestions(); track $index) {\r\n          <!-- stopPropagation prevents ngCombobox's host click handler from running commit(),\r\n               which would otherwise overwrite our just-cleared query via the [(value)] model -->\r\n          <div ngOption [value]=\"tag\" [label]=\"tag\" (pointerdown)=\"$event.preventDefault()\"\r\n            (click)=\"addTag(tag); $event.stopPropagation()\">\r\n            <span class=\"option-label\">{{ tag }}</span>\r\n          </div>\r\n          }\r\n        </div>\r\n      </div>\r\n      }\r\n    </ng-template>\r\n  </ng-template>\r\n</div>", styles: [":host{interpolate-size:allow-keywords}:host .autocomplete{--tags-gap: 2px;display:flex;flex-flow:row wrap;align-items:center;gap:var(--tags-gap)}:host .autocomplete input{border:0;background-color:transparent;flex:1;order:1}:host .autocomplete input,:host .autocomplete .tag{padding:var(--omm-spacing-xs);line-height:1em}:host .autocomplete .tag-slot{display:inline-flex;overflow:hidden}:host .autocomplete .tag{--tag-border-color: var(--omm-outline);display:inline-flex;flex:none;align-items:center;gap:2px;white-space:nowrap;border:1px solid var(--tag-border-color);border-radius:.25em}:host .autocomplete .tag:focus-within{--tag-border-color: var(--omm-accent)}:host .autocomplete .tag .remove{outline-offset:-2px;cursor:pointer;line-height:1;color:var(--tag-border-color)}:host .autocomplete .tag .remove:not(:hover){background-color:transparent}@media(hover:hover){:host .autocomplete .tag .remove{opacity:0;pointer-events:none}:host .autocomplete .tag:hover .remove,:host .autocomplete .tag:focus-within .remove{opacity:1;pointer-events:auto}}:host .autocomplete .tag--entering{animation:tag-width-in var(--omm-spring-340-26) both,tag-pop-in var(--omm-spring-420-26) both,tag-fade-in var(--omm-spring-300-26) both}:host .autocomplete .tag--leaving{pointer-events:none;animation:tag-width-out var(--omm-spring-340-26-cut450) both,tag-pop-out var(--omm-spring-420-26-cut450) both,tag-fade-out var(--omm-spring-300-26-cut450) both}@media(prefers-reduced-motion:reduce){:host .autocomplete .tag--entering{animation:tag-fade-in var(--omm-spring-300-26) both}:host .autocomplete .tag--leaving{animation:tag-fade-out var(--omm-spring-300-26-cut450) both}}:host [ngCombobox]:has([aria-expanded=false]) .popup{display:none}:host .popup{background-color:var(--omm-pane-surface);border:1px solid var(--omm-pane-surface-outline);border-radius:var(--omm-corner-s);overflow:hidden}:host [ngOption]{padding:var(--omm-spacing-xs) var(--omm-spacing-s);cursor:pointer}:host [ngOption][aria-selected=true]{background-color:var(--omm-selected-background)}:host [ngOption][data-active=true]{background-color:var(--omm-active-background)}@keyframes tag-width-in{0%{width:0;margin-inline-end:calc(-1 * var(--tags-gap))}}@keyframes tag-pop-in{0%{scale:.5}}@keyframes tag-fade-in{0%{opacity:0}}@keyframes tag-width-out{to{width:0;margin-inline-end:calc(-1 * var(--tags-gap))}}@keyframes tag-pop-out{to{scale:.6}}@keyframes tag-fade-out{to{opacity:0}}\n"] }]
        }], propDecorators: { allTags: [{ type: i0.Input, args: [{ isSignal: true, alias: "allTags", required: true }] }], options: [{ type: i0.ViewChildren, args: [i0.forwardRef(() => Option), { isSignal: true }] }] } });

/** Below this many characters a passphrase is "too short", whatever it contains. */
const PASSPHRASE_MIN_LENGTH = 8;
// Score bands in bits: weak < 40 ≤ fair < 60 ≤ good < 80 ≤ strong.
const BANDS = [40, 60, 80];
// A character that only continues a repeat, run or keyboard row is worth this much.
const PREDICTABLE_BITS = 1;
// Every separate word (three letters or more, next to a space, dash or dot).
const WORD_BONUS_BITS = 3;
const LETTER_BITS = Math.log2(26);
const MIXED_CASE_BITS = Math.log2(52);
const DIGIT_BITS = Math.log2(10);
const SYMBOL_BITS = Math.log2(33);
const KEYBOARD_ROWS = ['1234567890', 'qwertyuiop', 'qwertzuiop', 'asdfghjkl', 'yxcvbnm', 'zxcvbnm'];
const SEPARATORS = new Set([' ', '-', '.']);
/**
 * Rates how hard a passphrase is to guess. A small, dictionary-free estimate:
 * each run of letters, digits or symbols adds its length × the bits of its
 * character set, characters that only continue a pattern (`aaa`, `abc`,
 * `123`, `qwe`) add almost nothing, and word phrases get a small bonus per
 * word. Runs only on the device; nothing is stored or sent.
 */
function ratePassphrase(value) {
    const chars = [...(value ?? '')];
    if (chars.length < PASSPHRASE_MIN_LENGTH)
        return 0;
    const bits = estimateBits(chars);
    const band = BANDS.findIndex((limit) => bits < limit);
    return (band === -1 ? 4 : band + 1);
}
/** Bits of entropy estimated for a passphrase (exported for tuning and tests). */
function estimatePassphraseBits(value) {
    return estimateBits([...value]);
}
function estimateBits(chars) {
    const predictable = findPredictable(chars);
    const runs = splitRuns(chars);
    let bits = 0;
    let offset = 0;
    let words = 0;
    runs.forEach((run, i) => {
        // A space between words says little; the words carry the strength.
        if (!isSeparatorAt(runs, i)) {
            const { perChar, extra } = runBits(run);
            bits += extra;
            run.chars.forEach((_, j) => {
                bits += predictable[offset + j] ? PREDICTABLE_BITS : perChar;
            });
        }
        if (isWord(run) && (isSeparatorAt(runs, i - 1) || isSeparatorAt(runs, i + 1)))
            words++;
        offset += run.chars.length;
    });
    return bits + words * WORD_BONUS_BITS;
}
function runBits(run) {
    if (run.kind === 'digit')
        return { perChar: DIGIT_BITS, extra: 0 };
    if (run.kind === 'symbol')
        return { perChar: SYMBOL_BITS, extra: 0 };
    const upper = run.chars.map((c) => c !== c.toLowerCase());
    if (upper.every((u) => !u))
        return { perChar: LETTER_BITS, extra: 0 };
    // "Sunset" or "SUNSET": one more bit for the choice, not a bigger alphabet.
    if (upper.every((u) => u) || (upper[0] && upper.slice(1).every((u) => !u))) {
        return { perChar: LETTER_BITS, extra: 1 };
    }
    return { perChar: MIXED_CASE_BITS, extra: 0 };
}
function splitRuns(chars) {
    const runs = [];
    for (const c of chars) {
        const kind = kindOf(c);
        const last = runs[runs.length - 1];
        if (last && last.kind === kind)
            last.chars.push(c);
        else
            runs.push({ kind, chars: [c] });
    }
    return runs;
}
function kindOf(c) {
    if (/\p{L}/u.test(c))
        return 'letter';
    if (/\p{N}/u.test(c))
        return 'digit';
    return 'symbol';
}
function isWord(run) {
    return !!run && run.kind === 'letter' && run.chars.length >= 3;
}
function isSeparatorAt(runs, i) {
    const run = runs[i];
    return (!!run &&
        run.kind === 'symbol' &&
        run.chars.length === 1 &&
        SEPARATORS.has(run.chars[0]) &&
        isWord(runs[i - 1]) &&
        isWord(runs[i + 1]));
}
/**
 * Marks characters that continue a pattern of at least three: the same
 * character repeated, a run up or down (`abc`, `321`), or neighbours on a
 * keyboard row (`qwe`, `lkj`). The pattern's first character keeps its value.
 */
function findPredictable(chars) {
    const lower = chars.map((c) => c.toLowerCase());
    const marks = chars.map(() => false);
    for (let i = 2; i < lower.length; i++) {
        const [a, b, c] = [lower[i - 2], lower[i - 1], lower[i]];
        if (isRepeat(a, b, c) || isSequence(a, b, c) || isKeyboardRun(a, b, c)) {
            marks[i - 1] = true;
            marks[i] = true;
        }
    }
    return marks;
}
function isRepeat(a, b, c) {
    return a === b && b === c;
}
function isSequence(a, b, c) {
    const [x, y, z] = [a, b, c].map((s) => s.codePointAt(0) ?? 0);
    const step = y - x;
    return (step === 1 || step === -1) && z - y === step;
}
function isKeyboardRun(a, b, c) {
    return KEYBOARD_ROWS.some((row) => {
        const [x, y, z] = [row.indexOf(a), row.indexOf(b), row.indexOf(c)];
        if (x < 0 || y < 0 || z < 0)
            return false;
        const step = y - x;
        return (step === 1 || step === -1) && z - y === step;
    });
}

/**
 * An eye button that shows or hides what was typed into one or more password
 * fields. It switches their `type` between `password` and `text`; when they
 * are hidden, a slash draws across the eye.
 *
 * ```html
 * <input #pwd id="pwd" type="password" />
 * <omm-reveal-toggle [for]="[pwd]" />
 * ```
 *
 * Give each input an `id` so the button can name it in `aria-controls`.
 */
class RevealToggle {
    /** The inputs to show or hide together. */
    for = input([], ...(ngDevMode ? [{ debugName: "for" }] : /* istanbul ignore next */ []));
    /** True while the inputs show their text. */
    revealed = model(false, ...(ngDevMode ? [{ debugName: "revealed" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    controls = computed(() => this.for()
        .map((el) => el.id)
        .filter(Boolean)
        .join(' ') || null, ...(ngDevMode ? [{ debugName: "controls" }] : /* istanbul ignore next */ []));
    labelKey = computed(() => this.revealed() ? _('omm.ui.reveal-toggle.hide') : _('omm.ui.reveal-toggle.show'), ...(ngDevMode ? [{ debugName: "labelKey" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            const type = this.revealed() ? 'text' : 'password';
            for (const el of this.for())
                el.type = type;
        });
    }
    toggle() {
        this.revealed.update((r) => !r);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: RevealToggle, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.7", type: RevealToggle, isStandalone: true, selector: "omm-reveal-toggle", inputs: { for: { classPropertyName: "for", publicName: "for", isSignal: true, isRequired: false, transformFunction: null }, revealed: { classPropertyName: "revealed", publicName: "revealed", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { revealed: "revealedChange" }, ngImport: i0, template: "<button type=\"button\" class=\"icon reveal-toggle\" [attr.aria-pressed]=\"revealed()\"\r\n  [attr.aria-controls]=\"controls()\" [attr.aria-label]=\"labelKey() | translate\" [disabled]=\"disabled()\"\r\n  (click)=\"toggle()\">\r\n  <!-- The eye, its pupil and a slash that draws in while the text is hidden. -->\r\n  <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"\r\n    stroke-linejoin=\"round\" aria-hidden=\"true\">\r\n    <path class=\"eye\" d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\" />\r\n    <circle class=\"pupil\" cx=\"12\" cy=\"12\" r=\"3\" />\r\n    <path class=\"slash\" d=\"M4 4l16 16\" />\r\n  </svg>\r\n</button>\r\n", styles: [":host{--reveal-eye: var(--omm-spring-300-24);display:inline-flex;flex:none}.reveal-toggle{color:var(--omm-text-muted)}.reveal-toggle:hover:not(:disabled){color:var(--omm-text)}.reveal-toggle:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px}.reveal-toggle svg{width:1.25rem;height:1.25rem}.pupil{transform-box:fill-box;transform-origin:center;scale:.5;transition:scale var(--reveal-eye)}.slash{stroke-dasharray:23;stroke-dashoffset:0;transition:stroke-dashoffset var(--reveal-eye)}.reveal-toggle[aria-pressed=true] .pupil{scale:1}.reveal-toggle[aria-pressed=true] .slash{stroke-dashoffset:23}\n"], dependencies: [{ kind: "ngmodule", type: TranslateModule }, { kind: "pipe", type: i1$1.TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: RevealToggle, decorators: [{
            type: Component,
            args: [{ selector: 'omm-reveal-toggle', imports: [TranslateModule], template: "<button type=\"button\" class=\"icon reveal-toggle\" [attr.aria-pressed]=\"revealed()\"\r\n  [attr.aria-controls]=\"controls()\" [attr.aria-label]=\"labelKey() | translate\" [disabled]=\"disabled()\"\r\n  (click)=\"toggle()\">\r\n  <!-- The eye, its pupil and a slash that draws in while the text is hidden. -->\r\n  <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"\r\n    stroke-linejoin=\"round\" aria-hidden=\"true\">\r\n    <path class=\"eye\" d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\" />\r\n    <circle class=\"pupil\" cx=\"12\" cy=\"12\" r=\"3\" />\r\n    <path class=\"slash\" d=\"M4 4l16 16\" />\r\n  </svg>\r\n</button>\r\n", styles: [":host{--reveal-eye: var(--omm-spring-300-24);display:inline-flex;flex:none}.reveal-toggle{color:var(--omm-text-muted)}.reveal-toggle:hover:not(:disabled){color:var(--omm-text)}.reveal-toggle:focus-visible{outline:2px solid var(--omm-accent);outline-offset:-2px}.reveal-toggle svg{width:1.25rem;height:1.25rem}.pupil{transform-box:fill-box;transform-origin:center;scale:.5;transition:scale var(--reveal-eye)}.slash{stroke-dasharray:23;stroke-dashoffset:0;transition:stroke-dashoffset var(--reveal-eye)}.reveal-toggle[aria-pressed=true] .pupil{scale:1}.reveal-toggle[aria-pressed=true] .slash{stroke-dashoffset:23}\n"] }]
        }], ctorParameters: () => [], propDecorators: { for: [{ type: i0.Input, args: [{ isSignal: true, alias: "for", required: false }] }], revealed: [{ type: i0.Input, args: [{ isSignal: true, alias: "revealed", required: false }] }, { type: i0.Output, args: ["revealedChange"] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }] } });

/**
 * Marks content projected into `omm-new-passphrase` that belongs next to the
 * confirmation field, e.g. the submit button. With it, the confirmation row
 * becomes an `inline-submit` row.
 */
class ConfirmAction {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ConfirmAction, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.7", type: ConfirmAction, isStandalone: true, selector: "[ommConfirmAction]", ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ConfirmAction, decorators: [{
            type: Directive,
            args: [{ selector: '[ommConfirmAction]' }]
        }] });
const STRENGTH_KEYS = {
    0: _('omm.ui.new-passphrase.strength.too-short'),
    1: _('omm.ui.new-passphrase.strength.weak'),
    2: _('omm.ui.new-passphrase.strength.fair'),
    3: _('omm.ui.new-passphrase.strength.good'),
    4: _('omm.ui.new-passphrase.strength.strong'),
};
const MATCH_KEYS = {
    match: _('omm.ui.new-passphrase.match'),
    mismatch: _('omm.ui.new-passphrase.mismatch'),
};
let nextId = 0;
/**
 * The fields for setting a new passphrase: the passphrase with a strength
 * meter, its confirmation with live match feedback, and an eye that shows or
 * hides both. Motion from the "Password Strength" study (designbookmark.com/motion).
 *
 * The form control's value is the passphrase. The component owns the
 * confirmation and reports `required` while the passphrase is empty and
 * `passphraseMismatch` until the confirmation equals it. Strength only warns;
 * it never makes the control invalid.
 *
 * ```html
 * <omm-new-passphrase formControlName="pwd" [placeholder]="…" [confirmPlaceholder]="…" autofocus>
 *   <button ommConfirmAction type="submit">Create</button>
 * </omm-new-passphrase>
 * ```
 */
class NewPassphrase {
    /** Visible label above the passphrase field. */
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : /* istanbul ignore next */ []));
    /** Visible label above the confirmation field. */
    confirmLabel = input(...(ngDevMode ? [undefined, { debugName: "confirmLabel" }] : /* istanbul ignore next */ []));
    /** Placeholder of the passphrase field, for layouts without labels. */
    placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
    /** Placeholder of the confirmation field. */
    confirmPlaceholder = input('', ...(ngDevMode ? [{ debugName: "confirmPlaceholder" }] : /* istanbul ignore next */ []));
    /** Focuses the passphrase field once it is on screen. */
    autofocus = input(false, { ...(ngDevMode ? { debugName: "autofocus" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    value = signal('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    confirmation = signal('', ...(ngDevMode ? [{ debugName: "confirmation" }] : /* istanbul ignore next */ []));
    disabled = signal(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    revealed = signal(false, ...(ngDevMode ? [{ debugName: "revealed" }] : /* istanbul ignore next */ []));
    score = computed(() => ratePassphrase(this.value()), ...(ngDevMode ? [{ debugName: "score" }] : /* istanbul ignore next */ []));
    strengthKey = computed(() => STRENGTH_KEYS[this.score()], ...(ngDevMode ? [{ debugName: "strengthKey" }] : /* istanbul ignore next */ []));
    match = computed(() => {
        const value = this.value();
        const confirmation = this.confirmation();
        if (!confirmation)
            return 'none';
        if (confirmation === value)
            return 'match';
        // Still a correct beginning: don't call it wrong halfway through typing.
        if (value.startsWith(confirmation))
            return 'none';
        return 'mismatch';
    }, ...(ngDevMode ? [{ debugName: "match" }] : /* istanbul ignore next */ []));
    /** The match message, as a list so a new message is a new element that rises in. */
    matchMessages = computed(() => {
        const match = this.match();
        return match === 'none' ? [] : [MATCH_KEYS[match]];
    }, ...(ngDevMode ? [{ debugName: "matchMessages" }] : /* istanbul ignore next */ []));
    hasAction = computed(() => !!this.action(), ...(ngDevMode ? [{ debugName: "hasAction" }] : /* istanbul ignore next */ []));
    action = contentChild(ConfirmAction, ...(ngDevMode ? [{ debugName: "action" }] : /* istanbul ignore next */ []));
    passphraseInput = viewChild.required('passphraseInput');
    // Words only rise in once the component is on screen, not on first render.
    #ready = signal(false, ...(ngDevMode ? [{ debugName: "#ready" }] : /* istanbul ignore next */ []));
    riseIn = computed(() => (this.#ready() ? 'np-rise-in' : ''), ...(ngDevMode ? [{ debugName: "riseIn" }] : /* istanbul ignore next */ []));
    #uid = nextId++;
    passphraseId = `omm-new-passphrase-${this.#uid}`;
    confirmId = `${this.passphraseId}-confirm`;
    strengthId = `${this.passphraseId}-strength`;
    hintId = `${this.passphraseId}-hint`;
    matchId = `${this.passphraseId}-match`;
    bars = [0, 1, 2, 3];
    #onChange = () => { };
    #onTouched = () => { };
    #onValidatorChange = () => { };
    constructor() {
        afterNextRender(() => {
            this.#ready.set(true);
            if (this.autofocus())
                this.passphraseInput().nativeElement.focus();
        });
    }
    // -------- ControlValueAccessor --------
    writeValue(value) {
        this.value.set(value ?? '');
        // A value from the form (load, reset) starts the confirmation over.
        this.confirmation.set('');
    }
    registerOnChange(fn) {
        this.#onChange = fn;
    }
    registerOnTouched(fn) {
        this.#onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled.set(isDisabled);
    }
    // -------- Validator --------
    validate(control) {
        const value = control.value ?? '';
        const errors = {};
        if (!value)
            errors['required'] = true;
        if (this.confirmation() !== value)
            errors['passphraseMismatch'] = true;
        return Object.keys(errors).length ? errors : null;
    }
    registerOnValidatorChange(fn) {
        this.#onValidatorChange = fn;
    }
    // -------- template --------
    onPassphraseInput(value) {
        this.value.set(value);
        this.#onChange(value);
    }
    onConfirmationInput(value) {
        this.confirmation.set(value);
        this.#onValidatorChange();
    }
    onBlur() {
        this.#onTouched();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: NewPassphrase, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: NewPassphrase, isStandalone: true, selector: "omm-new-passphrase", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, confirmLabel: { classPropertyName: "confirmLabel", publicName: "confirmLabel", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, confirmPlaceholder: { classPropertyName: "confirmPlaceholder", publicName: "confirmPlaceholder", isSignal: true, isRequired: false, transformFunction: null }, autofocus: { classPropertyName: "autofocus", publicName: "autofocus", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.data-score": "score()", "class.np--empty": "!value()" } }, providers: [
            { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => NewPassphrase), multi: true },
            { provide: NG_VALIDATORS, useExisting: forwardRef(() => NewPassphrase), multi: true },
        ], queries: [{ propertyName: "action", first: true, predicate: ConfirmAction, descendants: true, isSignal: true }], viewQueries: [{ propertyName: "passphraseInput", first: true, predicate: ["passphraseInput"], descendants: true, isSignal: true }], ngImport: i0, template: "<div class=\"np-field\">\r\n  @if (label(); as text) {\r\n  <label [for]=\"passphraseId\">{{ text }}</label>\r\n  }\r\n  <div class=\"omm-input np-passphrase\">\r\n    <input #passphraseInput [id]=\"passphraseId\" type=\"password\" autocomplete=\"new-password\"\r\n      [placeholder]=\"placeholder()\" [value]=\"value()\" [disabled]=\"disabled()\"\r\n      [attr.aria-describedby]=\"strengthId + ' ' + hintId\" (input)=\"onPassphraseInput(passphraseInput.value)\"\r\n      (blur)=\"onBlur()\" />\r\n    <omm-reveal-toggle [for]=\"[passphraseInput, confirmInput]\" [(revealed)]=\"revealed\" [disabled]=\"disabled()\" />\r\n  </div>\r\n\r\n  <!-- Four bars fill one after another as the passphrase gets stronger. -->\r\n  <div class=\"np-meter\" aria-hidden=\"true\">\r\n    @for (bar of bars; track bar) {\r\n    <span class=\"np-bar\" [style.--i]=\"bar\"><span class=\"np-fill\" [class.np-fill--on]=\"bar < score()\"></span></span>\r\n    }\r\n  </div>\r\n\r\n  <p class=\"np-strength\">\r\n    <!-- A new word is a new element: it rises in; the old one just goes. -->\r\n    <span class=\"np-word\" [id]=\"strengthId\" aria-live=\"polite\">\r\n      @for (key of [strengthKey()]; track key) {\r\n      <span [animate.enter]=\"riseIn()\">{{ key | translate }}</span>\r\n      }\r\n    </span>\r\n    <span class=\"np-hint\" [id]=\"hintId\">{{ 'omm.ui.new-passphrase.hint' | translate }}</span>\r\n  </p>\r\n</div>\r\n\r\n<div class=\"np-field\">\r\n  @if (confirmLabel(); as text) {\r\n  <label [for]=\"confirmId\">{{ text }}</label>\r\n  }\r\n  <div class=\"np-confirm-row\" [class.inline-submit]=\"hasAction()\">\r\n    <div class=\"np-confirm\" [class.omm-input]=\"!hasAction()\">\r\n      <input #confirmInput [id]=\"confirmId\" type=\"password\" autocomplete=\"new-password\"\r\n        [placeholder]=\"confirmPlaceholder()\" [value]=\"confirmation()\" [disabled]=\"disabled()\"\r\n        [attr.aria-describedby]=\"matchId\" (input)=\"onConfirmationInput(confirmInput.value)\" (blur)=\"onBlur()\" />\r\n      <svg class=\"np-check\" [class.np-check--on]=\"match() === 'match'\" viewBox=\"0 0 24 24\" fill=\"none\"\r\n        stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\r\n        <path d=\"M5 12.5l4.5 4.5L19 7.5\" />\r\n      </svg>\r\n    </div>\r\n    <ng-content select=\"[ommConfirmAction]\" />\r\n  </div>\r\n\r\n  <p class=\"np-match\" [class.np-match--wrong]=\"match() === 'mismatch'\" [id]=\"matchId\" aria-live=\"polite\">\r\n    @for (key of matchMessages(); track key) {\r\n    <span [animate.enter]=\"riseIn()\">{{ key | translate }}</span>\r\n    }\r\n  </p>\r\n</div>\r\n", styles: [":host{--np-bar: var(--omm-spring-260-24);--np-word: var(--omm-spring-300-24);--np-check: var(--omm-spring-260-26);--np-stagger: 60ms;--np-rise: 6px;--np-color: var(--omm-text-muted);display:flex;flex-direction:column;gap:var(--omm-spacing)}@media(prefers-reduced-motion:reduce){:host{--np-stagger: 0ms;--np-rise: 0px}}:host([data-score=\"0\"]:not(.np--empty)),:host([data-score=\"1\"]){--np-color: var(--omm-color-error)}:host([data-score=\"2\"]){--np-color: var(--omm-color-warning)}:host([data-score=\"3\"]){--np-color: color-mix(in oklch, var(--omm-color-warning), var(--omm-color-success))}:host([data-score=\"4\"]){--np-color: var(--omm-color-success)}.np-field{display:flex;flex-direction:column;gap:var(--omm-spacing-xs)}.np-passphrase,.np-confirm{display:flex;align-items:center;padding:0}.np-passphrase input,.np-confirm input{flex:1;min-width:0;border:0;background-color:transparent}.np-passphrase omm-reveal-toggle{margin-inline-end:2px}.np-confirm{flex:1;min-width:0}.np-meter{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--omm-spacing-xs)}.np-bar{height:4px;border-radius:var(--omm-corner-xs);background-color:var(--omm-overlay);overflow:hidden}.np-fill{display:block;height:100%;background-color:var(--np-color);scale:0 1;transform-origin:left;transition:scale var(--np-bar) calc(var(--i) * var(--np-stagger))}.np-fill:dir(rtl){transform-origin:right}.np-fill.np-fill--on{scale:1 1}.np-strength,.np-match{margin:0;font-size:var(--omm-font-size-muted);line-height:1.4}.np-word{display:inline-grid;margin-inline-end:.5em;font-weight:var(--omm-font-weight-strong);color:var(--np-color)}.np-word>span{grid-area:1/1}.np-hint{color:var(--omm-text-muted)}.np-match{min-height:1.4em;color:var(--omm-color-success)}.np-match.np-match--wrong{color:var(--omm-color-warning)}.np-match>span{display:inline-block}.np-check{flex:none;width:1.125rem;height:1.125rem;margin-inline-end:var(--omm-input-padding);color:var(--omm-color-success)}.np-check path{stroke-dasharray:22;stroke-dashoffset:22;transition:stroke-dashoffset var(--np-check)}.np-check.np-check--on path{stroke-dashoffset:0}.np-rise-in{display:inline-block;animation:np-rise-in var(--np-word) both}@keyframes np-rise-in{0%{translate:0 var(--np-rise);opacity:0}}\n"], dependencies: [{ kind: "ngmodule", type: TranslateModule }, { kind: "component", type: RevealToggle, selector: "omm-reveal-toggle", inputs: ["for", "revealed", "disabled"], outputs: ["revealedChange"] }, { kind: "pipe", type: i1$1.TranslatePipe, name: "translate" }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: NewPassphrase, decorators: [{
            type: Component,
            args: [{ selector: 'omm-new-passphrase', imports: [TranslateModule, RevealToggle], providers: [
                        { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => NewPassphrase), multi: true },
                        { provide: NG_VALIDATORS, useExisting: forwardRef(() => NewPassphrase), multi: true },
                    ], host: {
                        '[attr.data-score]': 'score()',
                        '[class.np--empty]': '!value()',
                    }, template: "<div class=\"np-field\">\r\n  @if (label(); as text) {\r\n  <label [for]=\"passphraseId\">{{ text }}</label>\r\n  }\r\n  <div class=\"omm-input np-passphrase\">\r\n    <input #passphraseInput [id]=\"passphraseId\" type=\"password\" autocomplete=\"new-password\"\r\n      [placeholder]=\"placeholder()\" [value]=\"value()\" [disabled]=\"disabled()\"\r\n      [attr.aria-describedby]=\"strengthId + ' ' + hintId\" (input)=\"onPassphraseInput(passphraseInput.value)\"\r\n      (blur)=\"onBlur()\" />\r\n    <omm-reveal-toggle [for]=\"[passphraseInput, confirmInput]\" [(revealed)]=\"revealed\" [disabled]=\"disabled()\" />\r\n  </div>\r\n\r\n  <!-- Four bars fill one after another as the passphrase gets stronger. -->\r\n  <div class=\"np-meter\" aria-hidden=\"true\">\r\n    @for (bar of bars; track bar) {\r\n    <span class=\"np-bar\" [style.--i]=\"bar\"><span class=\"np-fill\" [class.np-fill--on]=\"bar < score()\"></span></span>\r\n    }\r\n  </div>\r\n\r\n  <p class=\"np-strength\">\r\n    <!-- A new word is a new element: it rises in; the old one just goes. -->\r\n    <span class=\"np-word\" [id]=\"strengthId\" aria-live=\"polite\">\r\n      @for (key of [strengthKey()]; track key) {\r\n      <span [animate.enter]=\"riseIn()\">{{ key | translate }}</span>\r\n      }\r\n    </span>\r\n    <span class=\"np-hint\" [id]=\"hintId\">{{ 'omm.ui.new-passphrase.hint' | translate }}</span>\r\n  </p>\r\n</div>\r\n\r\n<div class=\"np-field\">\r\n  @if (confirmLabel(); as text) {\r\n  <label [for]=\"confirmId\">{{ text }}</label>\r\n  }\r\n  <div class=\"np-confirm-row\" [class.inline-submit]=\"hasAction()\">\r\n    <div class=\"np-confirm\" [class.omm-input]=\"!hasAction()\">\r\n      <input #confirmInput [id]=\"confirmId\" type=\"password\" autocomplete=\"new-password\"\r\n        [placeholder]=\"confirmPlaceholder()\" [value]=\"confirmation()\" [disabled]=\"disabled()\"\r\n        [attr.aria-describedby]=\"matchId\" (input)=\"onConfirmationInput(confirmInput.value)\" (blur)=\"onBlur()\" />\r\n      <svg class=\"np-check\" [class.np-check--on]=\"match() === 'match'\" viewBox=\"0 0 24 24\" fill=\"none\"\r\n        stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\r\n        <path d=\"M5 12.5l4.5 4.5L19 7.5\" />\r\n      </svg>\r\n    </div>\r\n    <ng-content select=\"[ommConfirmAction]\" />\r\n  </div>\r\n\r\n  <p class=\"np-match\" [class.np-match--wrong]=\"match() === 'mismatch'\" [id]=\"matchId\" aria-live=\"polite\">\r\n    @for (key of matchMessages(); track key) {\r\n    <span [animate.enter]=\"riseIn()\">{{ key | translate }}</span>\r\n    }\r\n  </p>\r\n</div>\r\n", styles: [":host{--np-bar: var(--omm-spring-260-24);--np-word: var(--omm-spring-300-24);--np-check: var(--omm-spring-260-26);--np-stagger: 60ms;--np-rise: 6px;--np-color: var(--omm-text-muted);display:flex;flex-direction:column;gap:var(--omm-spacing)}@media(prefers-reduced-motion:reduce){:host{--np-stagger: 0ms;--np-rise: 0px}}:host([data-score=\"0\"]:not(.np--empty)),:host([data-score=\"1\"]){--np-color: var(--omm-color-error)}:host([data-score=\"2\"]){--np-color: var(--omm-color-warning)}:host([data-score=\"3\"]){--np-color: color-mix(in oklch, var(--omm-color-warning), var(--omm-color-success))}:host([data-score=\"4\"]){--np-color: var(--omm-color-success)}.np-field{display:flex;flex-direction:column;gap:var(--omm-spacing-xs)}.np-passphrase,.np-confirm{display:flex;align-items:center;padding:0}.np-passphrase input,.np-confirm input{flex:1;min-width:0;border:0;background-color:transparent}.np-passphrase omm-reveal-toggle{margin-inline-end:2px}.np-confirm{flex:1;min-width:0}.np-meter{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--omm-spacing-xs)}.np-bar{height:4px;border-radius:var(--omm-corner-xs);background-color:var(--omm-overlay);overflow:hidden}.np-fill{display:block;height:100%;background-color:var(--np-color);scale:0 1;transform-origin:left;transition:scale var(--np-bar) calc(var(--i) * var(--np-stagger))}.np-fill:dir(rtl){transform-origin:right}.np-fill.np-fill--on{scale:1 1}.np-strength,.np-match{margin:0;font-size:var(--omm-font-size-muted);line-height:1.4}.np-word{display:inline-grid;margin-inline-end:.5em;font-weight:var(--omm-font-weight-strong);color:var(--np-color)}.np-word>span{grid-area:1/1}.np-hint{color:var(--omm-text-muted)}.np-match{min-height:1.4em;color:var(--omm-color-success)}.np-match.np-match--wrong{color:var(--omm-color-warning)}.np-match>span{display:inline-block}.np-check{flex:none;width:1.125rem;height:1.125rem;margin-inline-end:var(--omm-input-padding);color:var(--omm-color-success)}.np-check path{stroke-dasharray:22;stroke-dashoffset:22;transition:stroke-dashoffset var(--np-check)}.np-check.np-check--on path{stroke-dashoffset:0}.np-rise-in{display:inline-block;animation:np-rise-in var(--np-word) both}@keyframes np-rise-in{0%{translate:0 var(--np-rise);opacity:0}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], confirmLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "confirmLabel", required: false }] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], confirmPlaceholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "confirmPlaceholder", required: false }] }], autofocus: [{ type: i0.Input, args: [{ isSignal: true, alias: "autofocus", required: false }] }], action: [{ type: i0.ContentChild, args: [i0.forwardRef(() => ConfirmAction), { isSignal: true }] }], passphraseInput: [{ type: i0.ViewChild, args: ['passphraseInput', { isSignal: true }] }] } });

const THEME_MODES = ['light', 'dark', 'system'];
const STORAGE_KEY = 'omm.theme';
const DEFAULT_MODE = 'system';
const SURFACE_DARK = '#121212';
const SURFACE_LIGHT = '#ffffff';
class ThemeService {
    mode = signal(DEFAULT_MODE, ...(ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []));
    resolved = signal('dark', ...(ngDevMode ? [{ debugName: "resolved" }] : /* istanbul ignore next */ []));
    #mediaQuery = null;
    #systemListener = null;
    #initialized = false;
    init() {
        if (this.#initialized)
            return;
        this.#initialized = true;
        const stored = this.#readStored();
        const mode = stored ?? DEFAULT_MODE;
        this.mode.set(mode);
        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
            this.#mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
            this.#systemListener = () => {
                if (this.mode() === 'system')
                    this.#apply();
            };
            this.#mediaQuery.addEventListener('change', this.#systemListener);
        }
        this.#apply();
    }
    setMode(mode) {
        this.mode.set(mode);
        try {
            localStorage.setItem(STORAGE_KEY, mode);
        }
        catch {
            // localStorage may be unavailable (private mode, quota) — theme still switches for this session
        }
        this.#apply();
    }
    #apply() {
        const mode = this.mode();
        const resolved = this.#resolve(mode);
        this.resolved.set(resolved);
        if (typeof document === 'undefined')
            return;
        const root = document.documentElement;
        if (mode === 'system') {
            root.removeAttribute('data-theme');
        }
        else {
            root.setAttribute('data-theme', mode);
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute('content', resolved === 'light' ? SURFACE_LIGHT : SURFACE_DARK);
        }
    }
    #resolve(mode) {
        if (mode === 'light' || mode === 'dark')
            return mode;
        return this.#mediaQuery?.matches ? 'light' : 'dark';
    }
    #readStored() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return this.#isSupported(raw) ? raw : null;
        }
        catch {
            return null;
        }
    }
    #isSupported(value) {
        return typeof value === 'string' && THEME_MODES.includes(value);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ThemeService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ThemeService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ThemeService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class ThemeToggle {
    labels = input({ light: 'Light', dark: 'Dark', system: 'System' }, ...(ngDevMode ? [{ debugName: "labels" }] : /* istanbul ignore next */ []));
    #theme = inject(ThemeService);
    mode = this.#theme.mode;
    options = computed(() => {
        const l = this.labels();
        return [
            { value: 'light', label: l.light, icon: SunIcon },
            { value: 'dark', label: l.dark, icon: MoonIcon },
            { value: 'system', label: l.system, icon: MonitorIcon },
        ];
    }, ...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    setMode(mode) {
        this.#theme.setMode(mode);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ThemeToggle, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.7", type: ThemeToggle, isStandalone: true, selector: "omm-theme-toggle", inputs: { labels: { classPropertyName: "labels", publicName: "labels", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: "<omm-button-toggle [options]=\"options()\" [value]=\"mode()\" (valueChange)=\"setMode($event)\" />\r\n", styles: [""], dependencies: [{ kind: "component", type: ButtonToggle, selector: "omm-button-toggle", inputs: ["options", "value", "ariaLabel", "iconSize"], outputs: ["valueChange"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ThemeToggle, decorators: [{
            type: Component,
            args: [{ selector: 'omm-theme-toggle', imports: [ButtonToggle], template: "<omm-button-toggle [options]=\"options()\" [value]=\"mode()\" (valueChange)=\"setMode($event)\" />\r\n" }]
        }], propDecorators: { labels: [{ type: i0.Input, args: [{ isSignal: true, alias: "labels", required: false }] }] } });

/** At most this many toasts are kept; older ones are dropped as new ones arrive. */
const MAX_TOASTS = 5;
/**
 * Keeps the list of toasts. `<omm-toaster>` renders them as a stack, so place
 * one in the app's root template.
 *
 * Timed toasts pause while the stack is open (hovered, focused or tapped), so
 * nothing disappears while the user is reading it.
 */
class ToastService {
    #toasts = signal([], ...(ngDevMode ? [{ debugName: "#toasts" }] : /* istanbul ignore next */ []));
    /** Newest first. */
    toasts = this.#toasts.asReadonly();
    #nextId = 1;
    #timers = new Map();
    #paused = false;
    /**
     * Shows a toast.
     * @param message - Plain text; it is never parsed as HTML.
     * @param type - Visual style.
     * @param options - Duration, sticky mode and actions.
     */
    toast(message, type = 'info', options = {}) {
        const { duration = 4000, sticky = false, action } = options;
        const actions = [...(action ? [action] : []), ...(options.actions ?? [])];
        const toast = {
            id: this.#nextId++,
            message,
            type,
            actions,
            sticky: sticky || actions.length > 0,
        };
        const kept = this.#toasts().slice(0, MAX_TOASTS - 1);
        for (const dropped of this.#toasts().slice(MAX_TOASTS - 1))
            this.#clearTimer(dropped.id);
        this.#toasts.set([toast, ...kept]);
        if (!toast.sticky) {
            const timer = { remaining: duration, startedAt: Date.now() };
            this.#timers.set(toast.id, timer);
            if (!this.#paused)
                this.#start(toast.id, timer);
        }
        return { id: toast.id, dismiss: () => this.dismiss(toast.id) };
    }
    /** Takes a toast away. Unknown or already dismissed ids are ignored. */
    dismiss(id) {
        this.#clearTimer(id);
        this.#toasts.update((list) => list.filter((t) => t.id !== id));
    }
    /** Stops every countdown; `resume()` continues each with the time it had left. */
    pause() {
        if (this.#paused)
            return;
        this.#paused = true;
        const now = Date.now();
        for (const timer of this.#timers.values()) {
            clearTimeout(timer.handle);
            timer.handle = undefined;
            timer.remaining = Math.max(timer.remaining - (now - timer.startedAt), 0);
        }
    }
    resume() {
        if (!this.#paused)
            return;
        this.#paused = false;
        for (const [id, timer] of this.#timers)
            this.#start(id, timer);
    }
    #start(id, timer) {
        timer.startedAt = Date.now();
        timer.handle = setTimeout(() => this.dismiss(id), timer.remaining);
    }
    #clearTimer(id) {
        clearTimeout(this.#timers.get(id)?.handle);
        this.#timers.delete(id);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ToastService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ToastService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ToastService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root',
                }]
        }] });

/**
 * Toast stack, ported from Kokonut UI's "Notification Stack"
 * (https://kokonutui.com/docs/cards/notification-stack, @dorianbaffier, MIT),
 * as shown in the designbookmark.com/motion studies.
 *
 * Collapsed, the newest toast is in front and up to two older ones peek out
 * above it, each 5 % smaller. Hovering, focusing or tapping the stack fans it
 * out. A toast can be swiped sideways or closed with the × at its end.
 *
 * Unlike the original, all motion is CSS: the drag writes `translate`
 * straight to the card, and on release the card springs back (520 46, the
 * original's critically damped spring) or flies off with a keyframe
 * animation. See toaster.scss.
 */
/** Collapsed: how much of each toast behind the front one peeks out (px). */
const PEEK = 10;
const VISIBLE_BEHIND = 2;
/** Expanded: space between toasts (px). */
const GAP = 8;
/** Used until a toast has been measured. */
const FALLBACK_HEIGHT = 56;
/** A swipe dismisses past this distance (px), or on a flick faster than this (px/ms). */
const DISMISS_DISTANCE = 100;
const DISMISS_VELOCITY = 0.11;
/** Movement (px) before deciding between a sideways swipe and anything else. */
const AXIS_LOCK = 6;
const VELOCITY_WINDOW_MS = 80;
/** Room around each toast that the clip keeps, for its shadow (px). */
const BLEED = 24;
class Toaster {
    /** Accessible name of each toast's × button. Defaults to the translated `omm.ui.toaster.dismiss`. */
    dismissLabel = input(...(ngDevMode ? [undefined, { debugName: "dismissLabel" }] : /* istanbul ignore next */ []));
    service = inject(ToastService);
    #host = inject(ElementRef).nativeElement;
    items = viewChildren('item', ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    #heights = signal(new Map(), ...(ngDevMode ? [{ debugName: "#heights" }] : /* istanbul ignore next */ []));
    #hovered = signal(false, ...(ngDevMode ? [{ debugName: "#hovered" }] : /* istanbul ignore next */ []));
    #focused = signal(false, ...(ngDevMode ? [{ debugName: "#focused" }] : /* istanbul ignore next */ []));
    #pinned = signal(false, ...(ngDevMode ? [{ debugName: "#pinned" }] : /* istanbul ignore next */ []));
    toasts = this.service.toasts;
    /** Hovered, focused or tapped: timers wait, and with several toasts the stack fans out. */
    #open = computed(() => this.#hovered() || this.#focused() || this.#pinned(), ...(ngDevMode ? [{ debugName: "#open" }] : /* istanbul ignore next */ []));
    expanded = computed(() => this.#open() && this.toasts().length > 1, ...(ngDevMode ? [{ debugName: "expanded" }] : /* istanbul ignore next */ []));
    slots = computed(() => {
        const list = this.toasts();
        const heights = this.#heights();
        const expanded = this.expanded();
        const heightOf = (t) => heights.get(t.id) ?? FALLBACK_HEIGHT;
        const frontHeight = list.length ? heightOf(list[0]) : 0;
        let offset = 0;
        return list.map((toast, depth) => {
            const height = heightOf(toast);
            const slot = expanded
                ? { transform: `translateY(${-offset}px)`, clip: `inset(${-BLEED}px)`, muted: false, hidden: false }
                : collapsedSlot(depth, height, frontHeight);
            offset += height + GAP;
            return slot;
        });
    }, ...(ngDevMode ? [{ debugName: "slots" }] : /* istanbul ignore next */ []));
    stackHeight = computed(() => {
        const list = this.toasts();
        if (!list.length)
            return 0;
        const heights = this.#heights();
        const heightOf = (t) => heights.get(t.id) ?? FALLBACK_HEIGHT;
        return this.expanded()
            ? list.reduce((sum, t) => sum + heightOf(t), 0) + (list.length - 1) * GAP
            : heightOf(list[0]) + Math.min(list.length - 1, VISIBLE_BEHIND) * PEEK;
    }, ...(ngDevMode ? [{ debugName: "stackHeight" }] : /* istanbul ignore next */ []));
    /** How each toast leaves, set just before it is dismissed. Default: fade. */
    #exits = new Map();
    #drag = null;
    #suppressClick = false;
    constructor() {
        const destroyRef = inject(DestroyRef);
        // Measure each toast when it appears and whenever its text rewraps.
        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver((entries) => {
                const next = new Map(this.#heights());
                for (const entry of entries) {
                    const el = entry.target;
                    next.set(Number(el.dataset['id']), el.offsetHeight);
                }
                this.#heights.set(next);
            });
            effect(() => {
                for (const item of this.items())
                    observer.observe(item.nativeElement);
            });
            destroyRef.onDestroy(() => observer.disconnect());
        }
        // Forget the heights of toasts that are gone.
        effect(() => {
            const ids = new Set(this.toasts().map((t) => t.id));
            const heights = this.#heights();
            if ([...heights.keys()].some((id) => !ids.has(id))) {
                this.#heights.set(new Map([...heights].filter(([id]) => ids.has(id))));
            }
        });
        effect(() => (this.#open() ? this.service.pause() : this.service.resume()));
        // A tap opens the stack until the user taps elsewhere or one toast is left.
        effect(() => {
            if (this.toasts().length <= 1)
                this.#pinned.set(false);
        });
        // Re-enter the top layer when a toast arrives while a modal dialog is open,
        // so the stack is drawn above the dialog opened after it.
        let shown = 0;
        effect(() => {
            const count = this.toasts().length;
            if (count > shown && this.#host.matches?.(':popover-open') && hasModalDialog()) {
                this.#host.hidePopover();
                this.#host.showPopover();
            }
            shown = count;
        });
        afterNextRender(() => this.#host.showPopover?.());
        destroyRef.onDestroy(() => this.service.resume());
    }
    // ---------- open / close the stack ----------
    onPointerEnter(event) {
        // Touch screens fire pointerenter on tap; only a real hover opens the stack.
        if (event.pointerType === 'mouse')
            this.#hovered.set(true);
    }
    onPointerLeave(event) {
        if (event.pointerType === 'mouse')
            this.#hovered.set(false);
    }
    onFocusIn() {
        this.#focused.set(true);
    }
    onFocusOut(event) {
        if (!this.#host.contains(event.relatedTarget))
            this.#focused.set(false);
    }
    onStackClick(event) {
        if (this.#suppressClick) {
            this.#suppressClick = false;
            return;
        }
        if (event.target.closest('button'))
            return;
        if (!this.expanded() && this.toasts().length > 1)
            this.#pinned.set(true);
    }
    onDocumentPointerDown(event) {
        if (!this.#host.contains(event.target))
            this.#pinned.set(false);
    }
    // ---------- dismiss ----------
    close(toast, event) {
        this.#moveFocusFrom(toast, event.currentTarget);
        this.#dismiss(toast.id, 'right');
    }
    run(toast, action) {
        action.callback();
        this.#dismiss(toast.id, 'fade');
    }
    #dismiss(id, exit) {
        this.#exits.set(id, exit);
        this.service.dismiss(id);
    }
    /** Keeps keyboard focus in the stack when the focused toast goes away. */
    #moveFocusFrom(toast, button) {
        if (button !== document.activeElement)
            return;
        const list = this.toasts();
        const at = list.indexOf(toast);
        const next = list[at + 1] ?? list[at - 1];
        const item = next && this.items().find((i) => i.nativeElement.dataset['id'] === `${next.id}`);
        item?.nativeElement.querySelector('.toaster-close')?.focus();
    }
    /** Plays the exit chosen in #dismiss, then lets Angular remove the element. */
    leave(event) {
        const el = event.target;
        const id = Number(el.dataset['id']);
        const exit = this.#exits.get(id) ?? 'fade';
        this.#exits.delete(id);
        el.classList.add(`toaster-item--leave-${exit}`);
        const running = el.getAnimations?.() ?? [];
        if (!running.length) {
            event.animationComplete();
            return;
        }
        Promise.all(running.map((a) => a.finished)).then(() => event.animationComplete(), () => event.animationComplete());
    }
    // ---------- swipe ----------
    onPointerDown(event, toast, depth) {
        // Only the front toast can be swiped while the stack is collapsed.
        if (this.#drag || (!this.expanded() && depth > 0))
            return;
        if (event.pointerType === 'mouse' && event.button !== 0)
            return;
        if (event.target.closest('button'))
            return;
        this.#suppressClick = false;
        this.#drag = {
            id: toast.id,
            pointerId: event.pointerId,
            card: event.currentTarget,
            startX: event.clientX,
            startY: event.clientY,
            dx: 0,
            axis: null,
            samples: [],
        };
    }
    onPointerMove(event) {
        const drag = this.#drag;
        if (!drag || drag.pointerId !== event.pointerId)
            return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (drag.axis === null) {
            if (Math.abs(dx) < AXIS_LOCK && Math.abs(dy) < AXIS_LOCK)
                return;
            drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
            if (drag.axis === 'x') {
                // Keep the swipe alive when the pointer leaves the card.
                drag.card.setPointerCapture?.(event.pointerId);
                drag.card.classList.add('toaster-card--dragging');
            }
        }
        if (drag.axis !== 'x')
            return;
        drag.dx = dx;
        drag.samples.push({ t: event.timeStamp, x: dx });
        if (drag.samples.length > 12)
            drag.samples.shift();
        // Written straight to the element: no change detection per pointer move.
        drag.card.style.translate = `${dx}px 0`;
        drag.card.style.opacity = `${Math.max(1 - Math.abs(dx) / 240, 0.3)}`;
    }
    onPointerUp(event) {
        const drag = this.#drag;
        if (!drag || drag.pointerId !== event.pointerId)
            return;
        this.#drag = null;
        if (drag.axis !== 'x')
            return;
        this.#suppressClick = true;
        const direction = dismissDirection(drag.dx, releaseVelocity(drag.samples));
        drag.card.classList.remove('toaster-card--dragging');
        if (direction === 0) {
            // The card springs back by transition (toaster.scss).
            drag.card.style.translate = '';
            drag.card.style.opacity = '';
            return;
        }
        this.#dismiss(drag.id, direction > 0 ? 'right' : 'left');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Toaster, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.7", type: Toaster, isStandalone: true, selector: "omm-toaster", inputs: { dismissLabel: { classPropertyName: "dismissLabel", publicName: "dismissLabel", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "popover": "manual" }, listeners: { "document:pointerdown": "onDocumentPointerDown($event)" } }, viewQueries: [{ propertyName: "items", predicate: ["item"], descendants: true, isSignal: true }], ngImport: i0, template: "<ol\r\n  class=\"toaster-stack\"\r\n  aria-live=\"polite\"\r\n  [class.toaster-stack--expanded]=\"expanded()\"\r\n  [style.height.px]=\"stackHeight()\"\r\n  (pointerenter)=\"onPointerEnter($event)\"\r\n  (pointerleave)=\"onPointerLeave($event)\"\r\n  (focusin)=\"onFocusIn()\"\r\n  (focusout)=\"onFocusOut($event)\"\r\n  (click)=\"onStackClick($event)\"\r\n>\r\n  @for (toast of toasts(); track toast.id; let depth = $index) {\r\n    @let slot = slots()[depth];\r\n    <li\r\n      #item\r\n      class=\"toaster-item\"\r\n      [attr.data-id]=\"toast.id\"\r\n      [class.toaster-item--muted]=\"slot.muted\"\r\n      [class.toaster-item--hidden]=\"slot.hidden\"\r\n      [class.toaster-item--front]=\"depth === 0 && !expanded() && toasts().length > 1\"\r\n      [style.transform]=\"slot.transform\"\r\n      [style.clip-path]=\"slot.clip\"\r\n      [style.z-index]=\"toasts().length - depth\"\r\n      [inert]=\"slot.muted\"\r\n      (animate.leave)=\"leave($event)\"\r\n    >\r\n      <div\r\n        class=\"toaster-card toaster-card--{{ toast.type }}\"\r\n        (pointerdown)=\"onPointerDown($event, toast, depth)\"\r\n        (pointermove)=\"onPointerMove($event)\"\r\n        (pointerup)=\"onPointerUp($event)\"\r\n        (pointercancel)=\"onPointerUp($event)\"\r\n        (lostpointercapture)=\"$event.target === $event.currentTarget && onPointerUp($event)\"\r\n      >\r\n        <div class=\"toaster-content\">\r\n          <p class=\"toaster-message\">{{ toast.message }}</p>\r\n          @if (toast.actions.length) {\r\n            <span class=\"toaster-actions\">\r\n              @for (action of toast.actions; track $index) {\r\n                <button type=\"button\" class=\"toaster-action\" (click)=\"run(toast, action)\">\r\n                  {{ action.label }}\r\n                </button>\r\n              }\r\n            </span>\r\n          }\r\n        </div>\r\n        <button\r\n          type=\"button\"\r\n          class=\"toaster-close\"\r\n          [attr.aria-label]=\"dismissLabel() ?? ('omm.ui.toaster.dismiss' | translate)\"\r\n          (click)=\"close(toast, $event)\"\r\n        >\r\n          <svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\">\r\n            <path d=\"M2 2l8 8M10 2l-8 8\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" />\r\n          </svg>\r\n        </button>\r\n      </div>\r\n    </li>\r\n  }\r\n</ol>\r\n", styles: [":host{--_offset: var(--omm-toaster-offset, var(--omm-spacing));--_corner: var(--omm-toaster-corner, var(--omm-corner-s));--_layout: .3s cubic-bezier(.23, 1, .32, 1);--_spring: var(--omm-spring-520-46);position:fixed;inset:auto 0 calc(var(--_offset) + var(--omm-safe-area-bottom, 0px));margin:0 auto;width:min(var(--omm-toaster-width, 24rem),100% - 2 * var(--omm-spacing));height:auto;padding:0;border:0;overflow:visible;background:transparent;color:var(--omm-text);pointer-events:none}@media(prefers-reduced-motion:reduce){:host{--_layout: .15s ease-out}}.toaster-stack{position:relative;margin:0;padding:0;list-style:none;pointer-events:auto;transition:height var(--_layout)}.toaster-item{position:absolute;inset-inline:0;bottom:0;transform-origin:50% 100%;transition:transform var(--_layout),clip-path var(--_layout),opacity var(--_layout),translate var(--_spring)}@starting-style{.toaster-item{opacity:0;translate:0 calc(100% + var(--omm-spacing))}}.toaster-item.toaster-item--hidden{opacity:0}.toaster-item.toaster-item--front{cursor:pointer}.toaster-item.toaster-item--muted .toaster-content,.toaster-item.toaster-item--muted .toaster-close{opacity:0}.toaster-item--leave-right{animation:toaster-fly-right .22s cubic-bezier(.55,0,1,.45) forwards}.toaster-item--leave-left{animation:toaster-fly-left .22s cubic-bezier(.55,0,1,.45) forwards}.toaster-item--leave-fade{animation:toaster-fade .2s ease-out forwards}@media(prefers-reduced-motion:reduce){.toaster-item--leave-right,.toaster-item--leave-left,.toaster-item--leave-fade{animation:toaster-fade-only .15s ease-out forwards}}@keyframes toaster-fly-right{to{translate:110% 0;opacity:0}}@keyframes toaster-fly-left{to{translate:-110% 0;opacity:0}}@keyframes toaster-fade{to{translate:0 30%;opacity:0}}@keyframes toaster-fade-only{to{opacity:0}}.toaster-card{--_surface: var(--omm-pane-surface);--_on-surface: var(--omm-text);--_outline: var(--omm-pane-surface-outline);position:relative;display:flex;align-items:start;gap:var(--omm-spacing-s);padding:var(--omm-spacing-s) var(--omm-spacing);border:1px solid var(--_outline);border-radius:var(--_corner);background-color:var(--_surface);color:var(--_on-surface);box-shadow:0 1px 2px #00000014,0 4px 16px #00000014;touch-action:pan-y;-webkit-user-select:none;user-select:none;transition:translate var(--_spring),opacity var(--_spring)}.toaster-card.toaster-card--dragging{transition:none}.toaster-card.toaster-card--success{--_surface: var(--omm-surface-success);--_on-surface: var(--omm-on-surface-success)}.toaster-card.toaster-card--warning{--_surface: var(--omm-surface-warning);--_on-surface: var(--omm-on-surface-warning)}.toaster-card.toaster-card--error{--_surface: var(--omm-surface-error);--_on-surface: var(--omm-on-surface-error)}.toaster-card.toaster-card--success,.toaster-card.toaster-card--warning,.toaster-card.toaster-card--error{--_outline: color-mix(in srgb, var(--_on-surface) 20%, transparent)}.toaster-content{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;column-gap:var(--omm-spacing);row-gap:var(--omm-spacing-xs);transition:opacity .2s ease}.toaster-message{margin:0;min-width:0;line-height:1.5;overflow-wrap:anywhere}.toaster-actions{display:flex;gap:var(--omm-spacing);margin-inline-start:auto}.toaster-action{padding:0;border:0;background:none;color:inherit;font:inherit;font-weight:var(--omm-font-weight-strong);line-height:1.5;text-decoration:underline;text-underline-offset:.2em;white-space:nowrap;cursor:pointer}.toaster-action:hover{background:none;text-decoration-thickness:2px}.toaster-action:focus-visible{outline:2px solid var(--omm-accent);outline-offset:2px;border-radius:var(--omm-corner-xs)}.toaster-close{flex:none;display:flex;align-items:center;justify-content:center;width:1.5rem;height:1.5rem;margin-inline-end:calc(var(--omm-spacing-xs) * -1);padding:0;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer;opacity:.7;transition:opacity .15s ease,background-color .15s ease}.toaster-close:hover{opacity:1;background-color:color-mix(in srgb,var(--_on-surface) 12%,transparent)}.toaster-close:focus-visible{opacity:1;outline:2px solid var(--omm-accent);outline-offset:2px}\n"], dependencies: [{ kind: "pipe", type: TranslatePipe, name: "translate" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: Toaster, decorators: [{
            type: Component,
            args: [{ selector: 'omm-toaster', imports: [TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush, host: {
                        // Manual popover: the stack lives in the top layer, so it shows above modal dialogs too.
                        popover: 'manual',
                        '(document:pointerdown)': 'onDocumentPointerDown($event)',
                    }, template: "<ol\r\n  class=\"toaster-stack\"\r\n  aria-live=\"polite\"\r\n  [class.toaster-stack--expanded]=\"expanded()\"\r\n  [style.height.px]=\"stackHeight()\"\r\n  (pointerenter)=\"onPointerEnter($event)\"\r\n  (pointerleave)=\"onPointerLeave($event)\"\r\n  (focusin)=\"onFocusIn()\"\r\n  (focusout)=\"onFocusOut($event)\"\r\n  (click)=\"onStackClick($event)\"\r\n>\r\n  @for (toast of toasts(); track toast.id; let depth = $index) {\r\n    @let slot = slots()[depth];\r\n    <li\r\n      #item\r\n      class=\"toaster-item\"\r\n      [attr.data-id]=\"toast.id\"\r\n      [class.toaster-item--muted]=\"slot.muted\"\r\n      [class.toaster-item--hidden]=\"slot.hidden\"\r\n      [class.toaster-item--front]=\"depth === 0 && !expanded() && toasts().length > 1\"\r\n      [style.transform]=\"slot.transform\"\r\n      [style.clip-path]=\"slot.clip\"\r\n      [style.z-index]=\"toasts().length - depth\"\r\n      [inert]=\"slot.muted\"\r\n      (animate.leave)=\"leave($event)\"\r\n    >\r\n      <div\r\n        class=\"toaster-card toaster-card--{{ toast.type }}\"\r\n        (pointerdown)=\"onPointerDown($event, toast, depth)\"\r\n        (pointermove)=\"onPointerMove($event)\"\r\n        (pointerup)=\"onPointerUp($event)\"\r\n        (pointercancel)=\"onPointerUp($event)\"\r\n        (lostpointercapture)=\"$event.target === $event.currentTarget && onPointerUp($event)\"\r\n      >\r\n        <div class=\"toaster-content\">\r\n          <p class=\"toaster-message\">{{ toast.message }}</p>\r\n          @if (toast.actions.length) {\r\n            <span class=\"toaster-actions\">\r\n              @for (action of toast.actions; track $index) {\r\n                <button type=\"button\" class=\"toaster-action\" (click)=\"run(toast, action)\">\r\n                  {{ action.label }}\r\n                </button>\r\n              }\r\n            </span>\r\n          }\r\n        </div>\r\n        <button\r\n          type=\"button\"\r\n          class=\"toaster-close\"\r\n          [attr.aria-label]=\"dismissLabel() ?? ('omm.ui.toaster.dismiss' | translate)\"\r\n          (click)=\"close(toast, $event)\"\r\n        >\r\n          <svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\">\r\n            <path d=\"M2 2l8 8M10 2l-8 8\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" />\r\n          </svg>\r\n        </button>\r\n      </div>\r\n    </li>\r\n  }\r\n</ol>\r\n", styles: [":host{--_offset: var(--omm-toaster-offset, var(--omm-spacing));--_corner: var(--omm-toaster-corner, var(--omm-corner-s));--_layout: .3s cubic-bezier(.23, 1, .32, 1);--_spring: var(--omm-spring-520-46);position:fixed;inset:auto 0 calc(var(--_offset) + var(--omm-safe-area-bottom, 0px));margin:0 auto;width:min(var(--omm-toaster-width, 24rem),100% - 2 * var(--omm-spacing));height:auto;padding:0;border:0;overflow:visible;background:transparent;color:var(--omm-text);pointer-events:none}@media(prefers-reduced-motion:reduce){:host{--_layout: .15s ease-out}}.toaster-stack{position:relative;margin:0;padding:0;list-style:none;pointer-events:auto;transition:height var(--_layout)}.toaster-item{position:absolute;inset-inline:0;bottom:0;transform-origin:50% 100%;transition:transform var(--_layout),clip-path var(--_layout),opacity var(--_layout),translate var(--_spring)}@starting-style{.toaster-item{opacity:0;translate:0 calc(100% + var(--omm-spacing))}}.toaster-item.toaster-item--hidden{opacity:0}.toaster-item.toaster-item--front{cursor:pointer}.toaster-item.toaster-item--muted .toaster-content,.toaster-item.toaster-item--muted .toaster-close{opacity:0}.toaster-item--leave-right{animation:toaster-fly-right .22s cubic-bezier(.55,0,1,.45) forwards}.toaster-item--leave-left{animation:toaster-fly-left .22s cubic-bezier(.55,0,1,.45) forwards}.toaster-item--leave-fade{animation:toaster-fade .2s ease-out forwards}@media(prefers-reduced-motion:reduce){.toaster-item--leave-right,.toaster-item--leave-left,.toaster-item--leave-fade{animation:toaster-fade-only .15s ease-out forwards}}@keyframes toaster-fly-right{to{translate:110% 0;opacity:0}}@keyframes toaster-fly-left{to{translate:-110% 0;opacity:0}}@keyframes toaster-fade{to{translate:0 30%;opacity:0}}@keyframes toaster-fade-only{to{opacity:0}}.toaster-card{--_surface: var(--omm-pane-surface);--_on-surface: var(--omm-text);--_outline: var(--omm-pane-surface-outline);position:relative;display:flex;align-items:start;gap:var(--omm-spacing-s);padding:var(--omm-spacing-s) var(--omm-spacing);border:1px solid var(--_outline);border-radius:var(--_corner);background-color:var(--_surface);color:var(--_on-surface);box-shadow:0 1px 2px #00000014,0 4px 16px #00000014;touch-action:pan-y;-webkit-user-select:none;user-select:none;transition:translate var(--_spring),opacity var(--_spring)}.toaster-card.toaster-card--dragging{transition:none}.toaster-card.toaster-card--success{--_surface: var(--omm-surface-success);--_on-surface: var(--omm-on-surface-success)}.toaster-card.toaster-card--warning{--_surface: var(--omm-surface-warning);--_on-surface: var(--omm-on-surface-warning)}.toaster-card.toaster-card--error{--_surface: var(--omm-surface-error);--_on-surface: var(--omm-on-surface-error)}.toaster-card.toaster-card--success,.toaster-card.toaster-card--warning,.toaster-card.toaster-card--error{--_outline: color-mix(in srgb, var(--_on-surface) 20%, transparent)}.toaster-content{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;column-gap:var(--omm-spacing);row-gap:var(--omm-spacing-xs);transition:opacity .2s ease}.toaster-message{margin:0;min-width:0;line-height:1.5;overflow-wrap:anywhere}.toaster-actions{display:flex;gap:var(--omm-spacing);margin-inline-start:auto}.toaster-action{padding:0;border:0;background:none;color:inherit;font:inherit;font-weight:var(--omm-font-weight-strong);line-height:1.5;text-decoration:underline;text-underline-offset:.2em;white-space:nowrap;cursor:pointer}.toaster-action:hover{background:none;text-decoration-thickness:2px}.toaster-action:focus-visible{outline:2px solid var(--omm-accent);outline-offset:2px;border-radius:var(--omm-corner-xs)}.toaster-close{flex:none;display:flex;align-items:center;justify-content:center;width:1.5rem;height:1.5rem;margin-inline-end:calc(var(--omm-spacing-xs) * -1);padding:0;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer;opacity:.7;transition:opacity .15s ease,background-color .15s ease}.toaster-close:hover{opacity:1;background-color:color-mix(in srgb,var(--_on-surface) 12%,transparent)}.toaster-close:focus-visible{opacity:1;outline:2px solid var(--omm-accent);outline-offset:2px}\n"] }]
        }], ctorParameters: () => [], propDecorators: { dismissLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "dismissLabel", required: false }] }], items: [{ type: i0.ViewChildren, args: ['item', { isSignal: true }] }] } });
/**
 * Bottom-aligned stack: each toast behind the front one is scaled from its
 * bottom edge and lifted so a strip of PEEK px shows above the one in front.
 * A taller toast would also stick out below the front one; that part is
 * clipped (only at the bottom, so the shadow stays).
 */
function collapsedSlot(depth, height, frontHeight) {
    const step = Math.min(depth, VISIBLE_BEHIND + 1);
    const scale = 1 - step * 0.05;
    const top = frontHeight + Math.min(depth, VISIBLE_BEHIND) * PEEK;
    const lift = top - height * scale;
    const clipBottom = Math.max(-lift, 0) / scale;
    return {
        transform: `translateY(${-lift}px) scale(${scale})`,
        clip: `inset(${-BLEED}px ${-BLEED}px ${clipBottom}px ${-BLEED}px)`,
        muted: depth > 0,
        hidden: depth > VISIBLE_BEHIND,
    };
}
/** Release velocity in px/ms from the last stretch of the gesture. */
function releaseVelocity(samples) {
    const last = samples.at(-1);
    if (!last)
        return 0;
    let first = last;
    for (let i = samples.length - 1; i >= 0; i--) {
        if (last.t - samples[i].t > VELOCITY_WINDOW_MS)
            break;
        first = samples[i];
    }
    const dt = last.t - first.t;
    return dt > 0 ? (last.x - first.x) / dt : 0;
}
/** Which way a released toast leaves, or 0 to spring back. A flick back toward rest returns it. */
function dismissDirection(dx, velocity) {
    const flick = Math.abs(velocity) > DISMISS_VELOCITY && Math.sign(velocity) === Math.sign(dx);
    if (Math.abs(dx) < DISMISS_DISTANCE && !flick)
        return 0;
    return (dx === 0 ? velocity : dx) > 0 ? 1 : -1;
}
function hasModalDialog() {
    try {
        return !!document.querySelector('dialog:modal');
    }
    catch {
        return false; // :modal not supported (older engines, jsdom)
    }
}

/**
 * Frame math for the thinking orb, ported from `thinking-orbs` 0.3.2
 * (https://libraries.dev/orbs, MIT © 2026 Jakub Antalik).
 *
 * Each frame function turns (size, time, options) into dots and lines,
 * already projected to 2D, dots sorted back to front. The defaults are the
 * original's numbers; constants it hard-codes (spin, tilt, wobble, drift …)
 * are named options here so they can be tuned.
 */
// The original tunes each state at 64, 32 and 20 px.
const PRESETS = {
    thinking: {
        64: { speed: 3.24, count: 0.25, size: 0.956, extra: { bandMul: 3.627, wobMul: 0.368 } },
        32: { speed: 3.5517, count: 0.0678, size: 1.31, extra: { bandMul: 3.8265, wobMul: 0.4751 } },
        20: { speed: 3.78, count: 0.028, size: 1.622, extra: { bandMul: 3.968, wobMul: 0.565 } },
    },
    working: {
        64: { speed: 1.885, count: 1, size: 1 },
        32: { speed: 2.9072, count: 0.4251, size: 1.6849 },
        20: { speed: 3.9, count: 0.238, size: 2.4 },
    },
    connecting: {
        64: { speed: 3.315, count: 1.35, size: 0.95 },
        32: { speed: 5.0104, count: 0.4942, size: 1.2571 },
        20: { speed: 6.63, count: 0.25, size: 1.52 },
    },
};
/** Every option of each mode with its unscaled default. */
const ORB_DEFAULTS = {
    // Original "ring" (state "breathing", labelled "Thinking…").
    thinking: {
        lanes: 5, // rows of dots across the band (before bandMul)
        segs: 88, // dots around the band
        bandMul: 1, // multiplier on lanes
        laneGap: 0.075, // distance between rows, in orb radii
        lobes: 3, // bumps of the main ripple
        wobMul: 1, // ripple strength
        wobSpeed: 1, // ripple speed
        rBase: 1.1,
        rDepth: 1.7,
    },
    // Original "orbits".
    working: {
        orbitN: 15, // number of orbits
        ghostN: 15, // dots tracing each orbit
        ghostR: 0.75,
        ghostA: 0.64, // opacity of the traces
        particles: 2, // runners per orbit
        partR: 0.4,
        partRDepth: 1.6,
        spin: 0.12, // turn of the whole system
        tilt: 0.3, // camera tilt (rad)
    },
    // Original "web".
    connecting: {
        nodeN: 30, // nodes on the sphere
        thr: 0.72, // nodes closer than this are linked (unit sphere)
        signals: 5, // dots travelling between nodes
        signalSpeed: 0.55, // hops per time unit
        nodeR: 1.4,
        nodeRDepth: 1.8,
        pulse: 0.25, // node size pulse
        lineW: 0.8,
        spread: 1, // sphere radius
        drift: 0.3, // how far nodes wander
        spin: 0.12,
        tilt: 0.32,
    },
};
/** Options that must be whole numbers. */
const ORB_INTEGER_OPTIONS = new Set([
    'lanes',
    'segs',
    'lobes',
    'orbitN',
    'ghostN',
    'particles',
    'nodeN',
    'signals',
]);
// Counts scale with the preset's `count`; densities along two axes by its square root.
const LINEAR_COUNTS = ['orbitN', 'ghostN', 'nodeN', 'signals'];
const SQRT_COUNTS = ['lanes', 'segs'];
const RADII = ['rBase', 'rDepth', 'ghostR', 'partR', 'partRDepth', 'nodeR', 'nodeRDepth'];
/** Dots are never drawn smaller than this (px). */
const R_MIN = 0.3;
/**
 * The options and speed tuned for the nearest of 64, 32 and 20 px: counts and
 * radii of the defaults scaled by that size's preset.
 */
function resolveOrb(mode, size) {
    const key = [64, 32, 20].reduce((best, s) => Math.abs(s - size) < Math.abs(best - size) ? s : best);
    const p = PRESETS[mode][key];
    const opts = { ...ORB_DEFAULTS[mode] };
    for (const k of LINEAR_COUNTS)
        if (k in opts)
            opts[k] = Math.max(1, Math.round(opts[k] * p.count));
    for (const k of SQRT_COUNTS)
        if (k in opts)
            opts[k] = Math.max(2, Math.round(opts[k] * Math.sqrt(p.count)));
    for (const k of RADII)
        if (k in opts)
            opts[k] *= p.size;
    return { speed: p.speed, opts: { ...opts, ...p.extra } };
}
/** Dot radii grow sublinearly with the orb. */
const radiusScale = (size) => (size / 300) ** 0.6;
/** Rotates by `yaw` around y, tilts by `tilt` around x, then scales and centres. */
function makeProj(yaw, tilt, cx, cy, scale) {
    const st = Math.sin(tilt);
    const ct = Math.cos(tilt);
    const sy = Math.sin(yaw);
    const cyw = Math.cos(yaw);
    return (x, y, z) => {
        const x1 = x * cyw + z * sy;
        const z1 = -x * sy + z * cyw;
        const y1 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        return [cx + x1 * scale, cy - y1 * scale, z2];
    };
}
/** Deterministic pseudo-random number in [0, 1). */
function hash(a, b) {
    const h = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return h - Math.floor(h);
}
/** Smooth 2D value noise in [0, 1]. */
function vnoise(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    let fx = x - xi;
    let fy = y - yi;
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    const a = hash(xi, yi);
    const b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1);
    const d = hash(xi + 1, yi + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
/** Evenly spread direction i of n on the unit sphere (golden spiral). */
function fibDir(i, n) {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const y = 1 - (2 * (i + 0.5)) / n;
    const rad = Math.sqrt(1 - y * y);
    const a = i * golden;
    return [rad * Math.cos(a), y, rad * Math.sin(a)];
}
const lerp = (a, b, f) => a + (b - a) * f;
const frac = (x) => x - Math.floor(x);
function finalize(dots, lines = []) {
    const visible = dots.filter((d) => d.a >= 0.02);
    for (const d of visible)
        d.r = Math.max(R_MIN, d.r);
    return { dots: visible.sort((a, b) => a.z - b.z), lines: lines.filter((l) => l.a >= 0.02) };
}
/** Thinking: a band of dots seen face-on, its outline rippling. */
function thinking(size, t, o) {
    const c = size / 2;
    const R = c * 0.78;
    const camTilt = 0.3;
    const pt = makeProj(0, camTilt, c, c, 1);
    const rs = radiusScale(size);
    const dots = [];
    // The band's plane, tilted back by the camera tilt so it faces the viewer:
    // u = x axis, v = y tilted, n = u × v.
    const vy = Math.cos(-camTilt);
    const vz = Math.sin(-camTilt);
    const ny = -vz;
    const nz = vy;
    const wobMul = o['wobMul'];
    const ts = t * o['wobSpeed'];
    const baseR = R / (1 + 0.85 * 0.23 * wobMul);
    const segs = Math.max(3, Math.round(o['segs']));
    const lanes = Math.max(1, Math.round(o['lanes'] * o['bandMul']));
    const mid = (lanes - 1) / 2;
    for (let w = 0; w < lanes; w++) {
        const off = (w - mid) * o['laneGap'];
        const edge = Math.abs(w - mid) / Math.max(1, mid);
        for (let k = 0; k < segs; k++) {
            const a = (k / segs) * 2 * Math.PI;
            const wob = (0.16 * Math.sin(a * o['lobes'] - ts * 1.7 + w * 0.22) + 0.07 * Math.sin(a * 5 + ts * 1.1)) *
                wobMul;
            const x = Math.cos(a);
            const y = vy * Math.sin(a) + ny * off;
            const z = vz * Math.sin(a) + nz * off;
            const s = (baseR * (1 + wob)) / Math.hypot(x, y, z);
            const [px, py, zr] = pt(x * s, y * s, z * s);
            const depth = (zr / R + 1) / 2;
            dots.push({
                x: px,
                y: py,
                z: zr,
                r: (o['rBase'] + o['rDepth'] * depth) * (1 - 0.25 * edge) * rs,
                white: 0.52 - 0.44 * depth + 0.18 * edge,
                a: 0.4 + 0.6 * depth,
            });
        }
    }
    return finalize(dots);
}
/** Working: particles running round a dozen tilted orbits, each orbit traced faintly. */
function working(size, t, o) {
    const c = size / 2;
    const R = c * 0.82;
    const pt = makeProj(t * o['spin'], o['tilt'], c, c, 1);
    const rs = radiusScale(size);
    const dots = [];
    for (let orb = 0; orb < o['orbitN']; orb++) {
        const h1 = hash(orb, 1.7);
        const h2 = hash(orb, 5.2);
        const h3 = hash(orb, 8.9);
        const ro = R * (0.45 + 0.52 * h1);
        // Orbit plane from its normal n; u and v span the plane.
        const th = h1 * 2 * Math.PI;
        const phi = Math.acos(2 * h2 - 1);
        const nx = Math.sin(phi) * Math.cos(th);
        const ny = Math.cos(phi);
        const nz = Math.sin(phi) * Math.sin(th);
        const ul = Math.max(1e-6, Math.hypot(ny, nx));
        const ux = -ny / ul;
        const uy = nx / ul;
        const vx = -nz * uy;
        const vy = nz * ux;
        const vz = nx * uy - ny * ux;
        const at = (a) => pt((ux * Math.cos(a) + vx * Math.sin(a)) * ro, (uy * Math.cos(a) + vy * Math.sin(a)) * ro, vz * Math.sin(a) * ro);
        const speed = (0.25 + 0.55 * h3) * (h3 > 0.5 ? 1 : -1);
        for (let k = 0; k < o['ghostN']; k++) {
            const [x, y, z] = at((k / o['ghostN']) * 2 * Math.PI);
            const depth = (z / ro + 1) / 2;
            dots.push({ x, y, z, r: o['ghostR'] * rs, white: 0.72, a: o['ghostA'] * (0.4 + 0.6 * depth) });
        }
        for (let m = 0; m < o['particles']; m++) {
            const [x, y, z] = at(t * speed + (m / o['particles']) * 2 * Math.PI + h2 * 6);
            const depth = (z / ro + 1) / 2;
            dots.push({
                x,
                y,
                z,
                r: (o['partR'] + o['partRDepth'] * depth) * rs,
                white: 0.3 - 0.22 * depth,
                a: 1,
            });
        }
    }
    return finalize(dots);
}
/**
 * Connecting: nodes wandering over a sphere, linked when close, with signals
 * hopping from node to node.
 */
function connecting(size, t, o) {
    const c = size / 2;
    const pt = makeProj(t * o['spin'], o['tilt'], c, c, c * 0.8 * o['spread']);
    const rs = radiusScale(size);
    const nodeN = Math.max(1, Math.round(o['nodeN']));
    const { thr, nodeR, nodeRDepth, drift } = o;
    const nodes = [];
    for (let i = 0; i < nodeN; i++) {
        const d = fibDir(i, nodeN);
        const x = d[0] + drift * (vnoise(i * 0.31 + 9, t * 0.24) - 0.5) * 2;
        const y = d[1] + drift * (vnoise(i * 0.53 + 27, t * 0.21) - 0.5) * 2;
        const z = d[2] + drift * (vnoise(i * 0.77 + 55, t * 0.27) - 0.5) * 2;
        const l = Math.hypot(x, y, z);
        nodes.push([x / l, y / l, z / l]);
    }
    const projected = nodes.map(([x, y, z]) => pt(x, y, z));
    const lines = [];
    const lineW = Math.max(0.6, o['lineW'] * rs);
    for (let i = 0; i < nodeN; i++) {
        for (let j = i + 1; j < nodeN; j++) {
            const dist = Math.hypot(nodes[i][0] - nodes[j][0], nodes[i][1] - nodes[j][1], nodes[i][2] - nodes[j][2]);
            if (dist >= thr)
                continue;
            const [x1, y1, z1] = projected[i];
            const [x2, y2, z2] = projected[j];
            const depth = ((z1 + z2) / 2 + 1) / 2;
            lines.push({ x1, y1, x2, y2, white: 0.42, a: (1 - dist / thr) * (0.3 + 0.55 * depth), w: lineW });
        }
    }
    const dots = projected.map(([x, y, z], i) => {
        const depth = (z + 1) / 2;
        const pulse = 1 + o['pulse'] * Math.sin(t * 1.4 + i * 2.7);
        return { x, y, z, r: (nodeR + nodeRDepth * depth) * pulse * rs, white: 0.55 - 0.45 * depth, a: 1 };
    });
    // Each signal travels from one random node to another, then picks a new pair.
    for (let s = 0; s < o['signals']; s++) {
        const phase = t * o['signalSpeed'] + s * 7.31;
        const seg = Math.floor(phase);
        const a = Math.floor(hash(seg, s * 3.1 + 1.7) * nodeN);
        const b = Math.floor(hash(seg, s * 5.7 + 4.2) * nodeN);
        if (a === b)
            continue;
        const f = frac(phase);
        const x = lerp(nodes[a][0], nodes[b][0], f);
        const y = lerp(nodes[a][1], nodes[b][1], f);
        const z = lerp(nodes[a][2], nodes[b][2], f);
        const l = Math.max(1e-6, Math.hypot(x, y, z));
        const [px, py, zr] = pt(x / l, y / l, z / l);
        const depth = (zr + 1) / 2;
        dots.push({
            x: px,
            y: py,
            z: zr,
            r: (nodeR * 1.5 + nodeRDepth * depth) * rs,
            white: 0.05,
            a: 0.5 + 0.5 * depth,
        });
    }
    return finalize(dots, lines);
}
const ORB_FRAMES = {
    thinking,
    working,
    connecting,
};

const LABELS = {
    thinking: _('omm.ui.thinking-orb.thinking'),
    working: _('omm.ui.thinking-orb.working'),
    connecting: _('omm.ui.thinking-orb.connecting'),
};
/** Longest step the clock takes between two frames (s), so a resumed orb doesn't jump. */
const MAX_STEP = 0.1;
/** Slack (ms) for frames that arrive a little early, so 30 fps on a 60 Hz screen is every 2nd frame. */
const FRAME_SLACK = 2;
/** The still frame shown with reduced motion (original's choice). */
const STILL_T = 0.6;
/**
 * A small animated orb of dots for "busy" states, ported from the
 * `thinking-orbs` library (https://libraries.dev/orbs, MIT © 2026 Jakub
 * Antalik). Frame math in orb-frames.ts.
 *
 * ```html
 * <omm-thinking-orb state="connecting" [size]="64" />
 * ```
 *
 * - `thinking`: a band of dots whose outline ripples
 * - `working`: particles running round tilted orbits
 * - `connecting`: nodes wandering over a sphere, linked when close, with
 *   signals hopping between them
 *
 * The dots are drawn in the host's CSS `color` (default `--omm-text`), fading
 * towards the background with depth, so the orb follows the theme; set
 * `color` to tint it. It's tuned for 64, 32 and 20 px and uses the nearest
 * tuning for other sizes. `opts` overrides single numbers of that tuning
 * (keys per state in `ORB_DEFAULTS`); the playground has a tuner for them.
 *
 * The orb only animates while on screen, at `fps` frames per second (30 by
 * default: the motion is slow, and it halves the cost of 60). With reduced
 * motion it shows a still frame.
 */
class ThinkingOrb {
    state = input('thinking', ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    /** Diameter in px. */
    size = input(64, ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
    /** Multiplier on the animation speed. */
    speed = input(1, ...(ngDevMode ? [{ debugName: "speed" }] : /* istanbul ignore next */ []));
    /** Frames drawn per second, at most the screen's rate. */
    fps = input(30, ...(ngDevMode ? [{ debugName: "fps" }] : /* istanbul ignore next */ []));
    /** Freezes the current frame. */
    paused = input(false, ...(ngDevMode ? [{ debugName: "paused" }] : /* istanbul ignore next */ []));
    /** Overrides options of the size's tuning, e.g. `{ nodeN: 50 }`; see `ORB_DEFAULTS`. */
    opts = input(...(ngDevMode ? [undefined, { debugName: "opts" }] : /* istanbul ignore next */ []));
    /** Replaces the state's default label, e.g. "Unlocking vault". */
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : /* istanbul ignore next */ []));
    labelKey = computed(() => LABELS[this.state()], ...(ngDevMode ? [{ debugName: "labelKey" }] : /* istanbul ignore next */ []));
    host = inject(ElementRef).nativeElement;
    canvas = viewChild.required('canvas');
    orb = computed(() => {
        const { speed, opts } = resolveOrb(this.state(), this.size());
        return { speed, opts: { ...opts, ...this.opts() } };
    }, ...(ngDevMode ? [{ debugName: "orb" }] : /* istanbul ignore next */ []));
    onScreen = signal(true, ...(ngDevMode ? [{ debugName: "onScreen" }] : /* istanbul ignore next */ []));
    reducedMotion = signal(false, ...(ngDevMode ? [{ debugName: "reducedMotion" }] : /* istanbul ignore next */ []));
    rendered = signal(false, ...(ngDevMode ? [{ debugName: "rendered" }] : /* istanbul ignore next */ []));
    ctx = null;
    /** The host's colour as RGB; read again only after `color` changes. */
    ink = null;
    raf = 0;
    t = 0;
    last = 0;
    constructor() {
        const destroyRef = inject(DestroyRef);
        afterNextRender(() => {
            this.ctx = this.canvas().nativeElement.getContext('2d');
            const mq = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
            if (mq) {
                this.reducedMotion.set(mq.matches);
                const onChange = () => this.reducedMotion.set(mq.matches);
                mq.addEventListener('change', onChange);
                destroyRef.onDestroy(() => mq.removeEventListener('change', onChange));
            }
            if (typeof IntersectionObserver !== 'undefined') {
                const io = new IntersectionObserver(([e]) => this.onScreen.set(e.isIntersecting));
                io.observe(this.host);
                destroyRef.onDestroy(() => io.disconnect());
            }
            this.rendered.set(true);
        });
        // Resize, redraw and start or stop the loop whenever an input changes.
        effect(() => {
            if (!this.rendered())
                return;
            const size = this.size();
            const canvas = this.canvas().nativeElement;
            const dpr = Math.min(2, globalThis.devicePixelRatio || 1);
            canvas.width = canvas.height = Math.round(size * dpr);
            this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
            this.orb();
            this.stop();
            if (this.reducedMotion())
                this.draw(STILL_T);
            else if (this.paused() || !this.onScreen())
                this.draw(this.t);
            else
                this.start();
        });
        destroyRef.onDestroy(() => this.stop());
    }
    redrawIfStill() {
        this.ink = null;
        if (!this.raf && this.rendered())
            this.draw(this.reducedMotion() ? STILL_T : this.t);
    }
    start() {
        this.last = performance.now();
        const tick = (now) => {
            this.raf = requestAnimationFrame(tick);
            const elapsed = now - this.last;
            if (elapsed < 1000 / Math.max(1, this.fps()) - FRAME_SLACK)
                return;
            this.last = now;
            this.t += Math.min(MAX_STEP, elapsed / 1000) * this.orb().speed * this.speed();
            this.draw(this.t);
        };
        this.raf = requestAnimationFrame(tick);
    }
    stop() {
        cancelAnimationFrame(this.raf);
        this.raf = 0;
    }
    draw(t) {
        const ctx = this.ctx;
        if (!ctx)
            return;
        const size = this.size();
        const { opts } = this.orb();
        this.ink ??= readInk(ctx, getComputedStyle(this.host).color);
        ctx.clearRect(0, 0, size, size);
        paint(ctx, ORB_FRAMES[this.state()](size, t, opts), this.ink);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ThinkingOrb, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.2.0", version: "21.2.7", type: ThinkingOrb, isStandalone: true, selector: "omm-thinking-orb", inputs: { state: { classPropertyName: "state", publicName: "state", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, speed: { classPropertyName: "speed", publicName: "speed", isSignal: true, isRequired: false, transformFunction: null }, fps: { classPropertyName: "fps", publicName: "fps", isSignal: true, isRequired: false, transformFunction: null }, paused: { classPropertyName: "paused", publicName: "paused", isSignal: true, isRequired: false, transformFunction: null }, opts: { classPropertyName: "opts", publicName: "opts", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null } }, host: { listeners: { "transitionend": "redrawIfStill()" }, properties: { "style.--orb-size.px": "size()" } }, viewQueries: [{ propertyName: "canvas", first: true, predicate: ["canvas"], descendants: true, isSignal: true }], ngImport: i0, template: "<canvas #canvas role=\"img\" [attr.aria-label]=\"label() ?? (labelKey() | translate)\"></canvas>\r\n", styles: [":host{--orb-size: 64px;display:inline-block;flex:none;width:var(--orb-size);height:var(--orb-size);color:var(--omm-text);transition:color 1ms}canvas{display:block;width:100%;height:100%}\n"], dependencies: [{ kind: "ngmodule", type: TranslateModule }, { kind: "pipe", type: i1$1.TranslatePipe, name: "translate" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: ThinkingOrb, decorators: [{
            type: Component,
            args: [{ selector: 'omm-thinking-orb', imports: [TranslateModule], changeDetection: ChangeDetectionStrategy.OnPush, host: {
                        '[style.--orb-size.px]': 'size()',
                        // A theme switch changes `color`; its (1 ms) transition tells us to redraw.
                        '(transitionend)': 'redrawIfStill()',
                    }, template: "<canvas #canvas role=\"img\" [attr.aria-label]=\"label() ?? (labelKey() | translate)\"></canvas>\r\n", styles: [":host{--orb-size: 64px;display:inline-block;flex:none;width:var(--orb-size);height:var(--orb-size);color:var(--omm-text);transition:color 1ms}canvas{display:block;width:100%;height:100%}\n"] }]
        }], ctorParameters: () => [], propDecorators: { state: [{ type: i0.Input, args: [{ isSignal: true, alias: "state", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], speed: [{ type: i0.Input, args: [{ isSignal: true, alias: "speed", required: false }] }], fps: [{ type: i0.Input, args: [{ isSignal: true, alias: "fps", required: false }] }], paused: [{ type: i0.Input, args: [{ isSignal: true, alias: "paused", required: false }] }], opts: [{ type: i0.Input, args: [{ isSignal: true, alias: "opts", required: false }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], canvas: [{ type: i0.ViewChild, args: ['canvas', { isSignal: true }] }] } });
/** Turns any CSS colour into RGB by letting the canvas normalise it. */
function readInk(ctx, css) {
    ctx.fillStyle = '#000';
    ctx.fillStyle = css;
    const s = String(ctx.fillStyle);
    const [r, g, b] = s.startsWith('#')
        ? [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16))
        : (s.match(/[\d.]+/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
    return { r, g, b, light: 0.2126 * r + 0.7152 * g + 0.0722 * b > 127.5 };
}
/** Shades and opacities are rounded to this many steps, so dots can be filled in batches. */
const SHADES = 32;
const ALPHAS = 16;
/**
 * Draws lines, then dots. Instead of one fill per dot (hundreds per frame),
 * dots of the same rounded shade and opacity go into one path and are filled
 * together. Batches are drawn in the order their first dot appears, i.e.
 * roughly back to front: shade follows depth, so the painter's order holds
 * well enough for dots this small.
 */
function paint(ctx, { dots, lines }, ink) {
    const colour = (step) => {
        const w = step / SHADES;
        const ramp = (c) => Math.round(ink.light ? c * (1 - w) : c + (255 - c) * w);
        return `rgb(${ramp(ink.r)},${ramp(ink.g)},${ramp(ink.b)})`;
    };
    const key = (white, a) => Math.round(Math.min(1, Math.max(0, white)) * SHADES) * (ALPHAS + 1) +
        Math.round(Math.min(1, a) * ALPHAS);
    const flush = (batches, draw) => {
        for (const [k, path] of batches) {
            ctx.globalAlpha = (k % (ALPHAS + 1)) / ALPHAS;
            ctx.fillStyle = ctx.strokeStyle = colour(Math.floor(k / (ALPHAS + 1)));
            draw(path);
        }
    };
    const batch = (batches, k) => {
        let path = batches.get(k);
        if (!path)
            batches.set(k, (path = new Path2D()));
        return path;
    };
    if (lines.length) {
        const batches = new Map();
        for (const l of lines) {
            const path = batch(batches, key(l.white, l.a));
            path.moveTo(l.x1, l.y1);
            path.lineTo(l.x2, l.y2);
        }
        // All lines of a frame share one width.
        ctx.lineWidth = lines[0].w;
        flush(batches, (p) => ctx.stroke(p));
    }
    const batches = new Map();
    for (const d of dots) {
        const path = batch(batches, key(d.white, d.a));
        path.moveTo(d.x + d.r, d.y);
        path.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    }
    flush(batches, (p) => ctx.fill(p));
    ctx.globalAlpha = 1;
}

/**
 * Turns a plain `<input>` into a currency field: `formControl`/`ngModel` see
 * `number | null`, the text is formatted on blur and shown ungrouped while editing.
 * Parsing and locale follow the same rules as `<omm-currency-input>`.
 *
 * ```html
 * <input ommCurrencyInput currency="USD" [formControl]="amount" />
 * ```
 */
class CurrencyInputDirective {
    #el = inject(ElementRef);
    currency = input('EUR', ...(ngDevMode ? [{ debugName: "currency" }] : /* istanbul ignore next */ []));
    /** BCP 47 locale for display and parsing. Defaults to the app's UI locale. */
    locale = input(null, ...(ngDevMode ? [{ debugName: "locale" }] : /* istanbul ignore next */ []));
    resolvedLocale = injectUiLocale(this.locale);
    fractionDigits = computed(() => currencyFractionDigits(this.currency(), this.resolvedLocale()), ...(ngDevMode ? [{ debugName: "fractionDigits" }] : /* istanbul ignore next */ []));
    value = signal(null, ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    focused = false;
    onChange = () => { };
    onTouched = () => { };
    constructor() {
        // Re-format when the locale or currency changes.
        effect(() => {
            this.resolvedLocale();
            this.fractionDigits();
            untracked(() => {
                const val = this.value();
                if (!this.focused && val !== null)
                    this.setText(this.formatNumber(val));
            });
        });
    }
    // ControlValueAccessor
    writeValue(value) {
        const n = typeof value === 'number' && Number.isFinite(value) ? value : null;
        this.value.set(n);
        if (n === null)
            this.setText('');
        else
            this.setText(this.focused ? this.formatPlain(n) : this.formatNumber(n));
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.#el.nativeElement.disabled = isDisabled;
    }
    // Validator
    validate(_control) {
        const raw = this.#el.nativeElement.value;
        if (raw.trim() && this.value() === null) {
            return { currencyInvalid: { value: raw } };
        }
        return null;
    }
    // Event handlers
    onFocus() {
        this.focused = true;
        const val = this.value();
        if (val !== null)
            this.setText(this.formatPlain(val));
    }
    onInput() {
        const parsed = parseAmount(this.#el.nativeElement.value, {
            locale: this.resolvedLocale(),
            fractionDigits: this.fractionDigits(),
            currency: this.currency(),
        });
        this.value.set(parsed);
        this.onChange(parsed);
    }
    onBlur() {
        this.focused = false;
        const val = this.value();
        if (val !== null)
            this.setText(this.formatNumber(val));
        this.onTouched();
    }
    // Formatting
    setText(text) {
        this.#el.nativeElement.value = text;
    }
    formatNumber(value) {
        return formatAmount(value, this.resolvedLocale(), this.fractionDigits());
    }
    formatPlain(value) {
        return formatAmount(value, this.resolvedLocale(), this.fractionDigits(), false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: CurrencyInputDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.7", type: CurrencyInputDirective, isStandalone: true, selector: "input[ommCurrencyInput]", inputs: { currency: { classPropertyName: "currency", publicName: "currency", isSignal: true, isRequired: false, transformFunction: null }, locale: { classPropertyName: "locale", publicName: "locale", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "inputmode": "decimal" }, listeners: { "focus": "onFocus()", "input": "onInput()", "blur": "onBlur()" }, properties: { "attr.data-symbol": "currency()" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => CurrencyInputDirective),
                multi: true,
            },
            {
                provide: NG_VALIDATORS,
                useExisting: forwardRef(() => CurrencyInputDirective),
                multi: true,
            },
        ], ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: CurrencyInputDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'input[ommCurrencyInput]',
                    standalone: true,
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => CurrencyInputDirective),
                            multi: true,
                        },
                        {
                            provide: NG_VALIDATORS,
                            useExisting: forwardRef(() => CurrencyInputDirective),
                            multi: true,
                        },
                    ],
                    host: {
                        inputmode: 'decimal',
                        '[attr.data-symbol]': 'currency()',
                        '(focus)': 'onFocus()',
                        '(input)': 'onInput()',
                        '(blur)': 'onBlur()',
                    },
                }]
        }], ctorParameters: () => [], propDecorators: { currency: [{ type: i0.Input, args: [{ isSignal: true, alias: "currency", required: false }] }], locale: [{ type: i0.Input, args: [{ isSignal: true, alias: "locale", required: false }] }] } });

class GrowingTextarea {
    #elRef = inject((ElementRef));
    constructor() {
        afterRenderEffect(() => {
            const textarea = this.#elRef.nativeElement;
            const maxHeight = 240;
            const resize = () => {
                textarea.style.height = 'auto';
                const height = Math.min(textarea.scrollHeight, maxHeight);
                textarea.style.height = height ? `${height}px` : 'var(--line-height)';
                textarea.style.overflowY = textarea.scrollHeight > maxHeight ? 'auto' : 'hidden';
            };
            resize(); // initial size
            textarea.addEventListener('input', resize);
            return () => {
                textarea.removeEventListener('input', resize);
            };
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: GrowingTextarea, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.7", type: GrowingTextarea, isStandalone: true, selector: "textarea[ommGrow]", host: { properties: { "attr.rows": "1" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.7", ngImport: i0, type: GrowingTextarea, decorators: [{
            type: Directive,
            args: [{
                    selector: 'textarea[ommGrow]',
                    host: {
                        '[attr.rows]': '1'
                    }
                }]
        }], ctorParameters: () => [] });

// Components

/**
 * Generated bundle index. Do not edit.
 */

export { ActionBar, ActionBarService, BottomSheet, ButtonToggle, Calendar, Checkbox, CollectionTree, ConfirmAction, ConfirmService, CurrencyInput, CurrencyInputDirective, Datepicker, DatepickerService, DragSelect, DragSelectItemDirective, EnvironmentService, FileDrop, GrowingTextarea, List, ListItem, ListItemToggle, NewPassphrase, ORB_DEFAULTS, ORB_INTEGER_OPTIONS, PASSPHRASE_MIN_LENGTH, PinPad, RevealToggle, Select, TagsInput, ThemeService, ThemeToggle, ThinkingOrb, ToastService, Toaster, Tooltip, UiLocale, currencyFractionDigits, estimatePassphraseBits, formatAmount, injectActionBar, injectUiLocale, parseAmount, ratePassphrase, resolveOrb, resolveUiLocale };
//# sourceMappingURL=omm-ui.mjs.map

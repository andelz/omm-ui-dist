/**
 * Generated bundle index. Do not edit.
 */
import { LucideIconData } from "lucide-angular";
import * as i0 from "@angular/core";
import { AnimationCallbackEvent, ElementRef, Signal } from "@angular/core";
import { AbstractControl, ControlValueAccessor, ValidationErrors, Validator } from "@angular/forms";
import { FocusKeyManager, FocusableOption } from "@angular/cdk/a11y";
import { Option } from "@angular/aria/listbox";
interface ButtonToggleOption<T = string> {
  value: T;
  label: string;
  icon?: LucideIconData;
  ariaLabel?: string;
}
export declare class ButtonToggle<T = string> {
  readonly options: import("@angular/core").InputSignal<ButtonToggleOption<T>[]>;
  readonly value: import("@angular/core").InputSignal<T>;
  readonly ariaLabel: import("@angular/core").InputSignal<string | undefined>;
  readonly iconSize: import("@angular/core").InputSignal<"xs" | "sm" | "md" | "lg" | "xl">;
  readonly valueChange: import("@angular/core").OutputEmitterRef<T>;
  protected select(option: ButtonToggleOption<T>): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ButtonToggle<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButtonToggle<any>, "omm-button-toggle", never, {
    "options": {
      "alias": "options";
      "required": true;
      "isSignal": true;
    };
    "value": {
      "alias": "value";
      "required": true;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "iconSize": {
      "alias": "iconSize";
      "required": false;
      "isSignal": true;
    };
  }, {
    "valueChange": "valueChange";
  }, never, never, true, never>;
}
/**
 * How much an action stands out. One `primary` action becomes the floating
 * action button; `high` actions get a filled background in the group next to
 * it; `normal` ones are plain icons.
 */
type ActionWeight = 'primary' | 'high' | 'normal';
/** Which side of the primary action the group of other actions sits on. */
type ActionBarGroupPosition = 'start' | 'end';
interface ActionBarAction {
  /**
   * Stable identity. The bar keeps an action's element while its id stays, and
   * animates actions in and out when ids come and go, so give the same action
   * the same id on every page (e.g. `settings`).
   */
  id: string;
  /** Accessible name and tooltip text. */
  label: string;
  icon: LucideIconData;
  /** Defaults to `normal`. Only the first `primary` action becomes the FAB. */
  weight?: ActionWeight;
  /**
   * Shows the label as text next to the icon. Only the primary action does
   * this, for a screen whose main step needs naming (unlock, done).
   */
  showLabel?: boolean;
  disabled?: boolean;
  run: () => void;
}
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
export declare class ActionBar {
  #private;
  /** Actions to show. When not set, the bar shows what pages registered with the {@link ActionBarService}. */
  readonly actions: import("@angular/core").InputSignal<readonly ActionBarAction[] | undefined>;
  /**
   * Which side of the primary action the group of other actions sits on.
   * `end` (the default) suits a page's tools; `start` suits a pair where the
   * group holds the way out, e.g. cancel before done. Either way the primary
   * action keeps its place.
   */
  readonly groupPosition: import("@angular/core").InputSignal<ActionBarGroupPosition>;
  protected readonly primary: import("@angular/core").Signal<ActionBarAction | undefined>;
  /** The primary action as a one-item list, so its icon can be keyed by id and morph. */
  protected readonly primaryIcon: import("@angular/core").Signal<ActionBarAction[]>;
  protected readonly rest: import("@angular/core").Signal<ActionBarAction[]>;
  protected readonly group: import("@angular/core").Signal<ElementRef<HTMLElement> | undefined>;
  protected readonly hlVisible: import("@angular/core").WritableSignal<boolean>;
  /** Set while the highlight appears, so it lands without sliding in from the last spot. */
  protected readonly hlSnap: import("@angular/core").WritableSignal<boolean>;
  protected readonly hlX: import("@angular/core").WritableSignal<number>;
  protected readonly hlW: import("@angular/core").WritableSignal<number>;
  constructor();
  protected run(action: ActionBarAction): void;
  protected onPointerOver(e: PointerEvent): void;
  protected onPointerLeave(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ActionBar, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ActionBar, "omm-action-bar", never, {
    "actions": {
      "alias": "actions";
      "required": false;
      "isSignal": true;
    };
    "groupPosition": {
      "alias": "groupPosition";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * Holds the actions shown by the app's {@link ActionBar}. Pages register
 * their actions while they are alive; the most recent registration wins, and
 * releasing it brings the previous one back. That lets a dialog or nested
 * route take the bar over for a while.
 *
 * Pages usually call {@link injectActionBar} instead of using this directly.
 */
export declare class ActionBarService {
  #private;
  /** The actions of the topmost registration (empty when there is none). */
  readonly actions: Signal<readonly ActionBarAction[]>;
  /**
   * Shows `actions` until the returned function is called. Pass a signal to
   * update the actions in place: the bar animates between the old and new set.
   */
  register(actions: Signal<readonly ActionBarAction[]> | readonly ActionBarAction[]): () => void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ActionBarService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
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
export declare function injectActionBar(actions: () => readonly ActionBarAction[]): void;
export declare class BottomSheet {
  ariaLabel: import("@angular/core").InputSignal<string | undefined>;
  /**
   * On a wide viewport, show a centred panel instead of a sheet along the
   * bottom edge. A full-width strip suits a phone held in one hand; on a
   * desktop window it stretches short content across the whole screen.
   */
  panelOnWide: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  closed: import("@angular/core").OutputEmitterRef<void>;
  private dlg;
  open(): void;
  close(): void;
  protected onClose(): void;
  protected onBackdropClick(e: MouseEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<BottomSheet, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BottomSheet, "omm-bottom-sheet", never, {
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "panelOnWide": {
      "alias": "panelOnWide";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closed": "closed";
  }, never, ["*"], true, never>;
}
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
export declare class Checkbox implements ControlValueAccessor {
  #private;
  /** Checked state; two-way bindable and driven by forms via `ControlValueAccessor`. */
  readonly checked: import("@angular/core").ModelSignal<boolean>;
  /** Disabled state; also set by forms through `setDisabledState`. */
  readonly disabled: import("@angular/core").ModelSignal<boolean>;
  /** Mixed/partial state — shows a dash and takes visual precedence over `checked`. */
  readonly indeterminate: import("@angular/core").InputSignal<boolean>;
  readonly required: import("@angular/core").InputSignal<boolean>;
  /** Accessible name when there is no projected label (icon-only checkbox). */
  readonly ariaLabel: import("@angular/core").InputSignal<string | undefined>;
  protected readonly checkIcon: import("lucide-angular").LucideIconData;
  protected readonly indeterminateIcon: import("lucide-angular").LucideIconData;
  protected readonly inputRef: import("@angular/core").Signal<ElementRef<HTMLInputElement>>;
  constructor();
  protected onToggle(event: Event): void;
  protected onBlur(): void;
  writeValue(value: boolean): void;
  registerOnChange(fn: (value: boolean) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<Checkbox, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Checkbox, "omm-checkbox", never, {
    "checked": {
      "alias": "checked";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "indeterminate": {
      "alias": "indeterminate";
      "required": false;
      "isSignal": true;
    };
    "required": {
      "alias": "required";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
  }, {
    "checked": "checkedChange";
    "disabled": "disabledChange";
  }, never, ["*"], true, never>;
}
export declare class CurrencyInput implements ControlValueAccessor, Validator {
  readonly currency: import("@angular/core").InputSignal<string>;
  /** BCP 47 locale for display and parsing. Defaults to the app's UI locale. */
  readonly locale: import("@angular/core").InputSignal<string | null>;
  protected readonly resolvedLocale: import("@angular/core").Signal<string>;
  private readonly value;
  protected readonly displayValue: import("@angular/core").WritableSignal<string>;
  protected readonly disabled: import("@angular/core").WritableSignal<boolean>;
  private readonly focused;
  private readonly uid;
  protected readonly inputId: string;
  protected readonly descriptionId: string;
  private readonly fractionDigits;
  /** Localized currency name for the input's description ("Euro"), or the ISO code. */
  protected readonly currencyName: import("@angular/core").Signal<string>;
  private onChange;
  protected onTouched: () => void;
  constructor();
  writeValue(value: number | null | undefined): void;
  registerOnChange(fn: (value: number | null) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  validate(_control: AbstractControl): ValidationErrors | null;
  protected onFocus(): void;
  protected onInput(event: Event): void;
  protected onBlur(): void;
  private formatNumber;
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyInput, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyInput, "omm-currency-input", never, {
    "currency": {
      "alias": "currency";
      "required": false;
      "isSignal": true;
    };
    "locale": {
      "alias": "locale";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * On-screen numeric PIN entry: a masked dot display over an underline plus a
 * 1–9 / 0 / backspace keypad. Implements ControlValueAccessor so it drops into
 * reactive forms (`[formControl]` / `formControlName`) with a string value of
 * the entered digits. Physical-keyboard input (digits, Backspace, Enter) is
 * handled too for desktop/a11y.
 */
export declare class PinPad implements ControlValueAccessor {
  #private;
  /** Fixed PIN length: the number of outlined slots, and the auto-submit threshold. */
  readonly length: import("@angular/core").InputSignal<number>;
  /** Accessible name for the keypad group; defaults to the translated "PIN entry". */
  readonly ariaLabel: import("@angular/core").InputSignal<string | undefined>;
  protected readonly defaultAriaLabel: import("@angular/core").Signal<any>;
  /** Focus the keypad on first render so a physical keyboard works immediately. */
  readonly autofocus: import("@angular/core").InputSignalWithTransform<boolean, string | boolean>;
  /**
   * When true, the filled dots play a subtle looping wave to signal that entry
   * is being processed (e.g. a PIN is being verified / a vault unlocked).
   */
  readonly verifying: import("@angular/core").InputSignalWithTransform<boolean, string | boolean>;
  readonly resetIcon: import("lucide-angular").LucideIconData;
  constructor();
  /** Move keyboard focus to the keypad so digit/Backspace/Enter keys are captured. */
  focus(): void;
  /** Emits the value once it reaches {@link maxLength} (e.g. to auto-advance). */
  readonly filled: import("@angular/core").OutputEmitterRef<string>;
  /** Emits on an Enter keypress, so hosts can treat it as "submit". */
  readonly submitted: import("@angular/core").OutputEmitterRef<void>;
  protected readonly value: import("@angular/core").WritableSignal<string>;
  protected readonly disabled: import("@angular/core").WritableSignal<boolean>;
  /** Slot indices [0..length) — each renders an outlined dot that fills once entered. */
  protected readonly slots: import("@angular/core").Signal<number[]>;
  protected readonly keys: string[];
  private onChange;
  protected onTouched: () => void;
  writeValue(v: string | null): void;
  registerOnChange(fn: (v: string) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  protected press(d: string): void;
  protected backspace(): void;
  protected onKeydown(e: KeyboardEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<PinPad, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinPad, "omm-pin-pad", never, {
    "length": {
      "alias": "length";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "autofocus": {
      "alias": "autofocus";
      "required": false;
      "isSignal": true;
    };
    "verifying": {
      "alias": "verifying";
      "required": false;
      "isSignal": true;
    };
  }, {
    "filled": "filled";
    "submitted": "submitted";
  }, never, never, true, never>;
}
interface CalendarDay {
  date: Date;
  dayNumber: number;
  dateIso: string;
  isToday: boolean;
  isSelected: boolean;
  isOutsideMonth: boolean;
  isDisabled: boolean;
  isFocusTarget: boolean;
  fullLabel: string;
}
interface WeekdayHeader {
  narrow: string;
  long: string;
}
export declare class Calendar {
  private readonly localeService;
  private readonly elementRef;
  private readonly cdr;
  readonly selectedDate: import("@angular/core").InputSignal<Date | null>;
  readonly initialFocusDate: import("@angular/core").InputSignal<Date>;
  readonly min: import("@angular/core").InputSignal<Date | null>;
  /** BCP 47 locale for labels and week layout. Defaults to the app's UI locale. */
  readonly locale: import("@angular/core").InputSignal<string | null>;
  protected readonly resolvedLocale: import("@angular/core").Signal<string>;
  readonly dateSelected: import("@angular/core").OutputEmitterRef<Date>;
  readonly closeRequested: import("@angular/core").OutputEmitterRef<void>;
  protected readonly focusedDate: import("@angular/core").WritableSignal<Date>;
  protected readonly weekdayHeaders: import("@angular/core").Signal<WeekdayHeader[]>;
  protected readonly monthYearLabel: import("@angular/core").Signal<string>;
  icons: {
    left: import("lucide-angular").LucideIconData;
    lefts: import("lucide-angular").LucideIconData;
    right: import("lucide-angular").LucideIconData;
    rights: import("lucide-angular").LucideIconData;
  };
  protected readonly weeks: import("@angular/core").Signal<CalendarDay[][]>;
  constructor();
  focusActiveCell(): void;
  protected selectDate(day: CalendarDay): void;
  protected navigateMonth(delta: number): void;
  protected navigateYear(delta: number): void;
  protected onGridKeydown(event: KeyboardEvent): void;
  private generateWeeks;
  private isBeforeMin;
  private moveFocusClamped;
  private addDays;
  private startOfWeek;
  private endOfWeek;
  private moveFocusMonth;
  private moveFocusYear;
  private isSameDay;
  private toIsoString;
  static ɵfac: i0.ɵɵFactoryDeclaration<Calendar, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Calendar, "omm-calendar", never, {
    "selectedDate": {
      "alias": "selectedDate";
      "required": false;
      "isSignal": true;
    };
    "initialFocusDate": {
      "alias": "initialFocusDate";
      "required": false;
      "isSignal": true;
    };
    "min": {
      "alias": "min";
      "required": false;
      "isSignal": true;
    };
    "locale": {
      "alias": "locale";
      "required": false;
      "isSignal": true;
    };
  }, {
    "dateSelected": "dateSelected";
    "closeRequested": "closeRequested";
  }, never, never, true, never>;
}
export declare class Datepicker implements ControlValueAccessor, Validator {
  readonly icon: import("lucide-angular").LucideIconData;
  private readonly localeService;
  readonly min: import("@angular/core").InputSignal<Date | null>;
  /** BCP 47 locale for display and parsing. Defaults to the app's UI locale. */
  readonly locale: import("@angular/core").InputSignal<string | null>;
  /** Accessible name of the text input. */
  readonly ariaLabel: import("@angular/core").InputSignal<string | null>;
  /** `aria-invalid` of the text input. Defaults to `true` while the text can't be parsed. */
  readonly ariaInvalid: import("@angular/core").InputSignal<boolean | "true" | "false" | null>;
  /** `aria-describedby` of the text input, e.g. the id of a hint or error. */
  readonly ariaDescribedby: import("@angular/core").InputSignal<string | null>;
  protected readonly resolvedLocale: import("@angular/core").Signal<string>;
  protected readonly selectedDate: import("@angular/core").WritableSignal<Date | null>;
  protected readonly inputValue: import("@angular/core").WritableSignal<string>;
  protected readonly disabled: import("@angular/core").WritableSignal<boolean>;
  protected readonly calendarDialog: import("@angular/core").Signal<ElementRef<HTMLDialogElement>>;
  protected readonly triggerButton: import("@angular/core").Signal<ElementRef<HTMLButtonElement>>;
  protected readonly calendarRef: import("@angular/core").Signal<Calendar>;
  protected readonly dateFormatPlaceholder: import("@angular/core").Signal<string>;
  /** The full date for the choose button's label, or null when nothing is selected. */
  protected readonly selectedDateLabel: import("@angular/core").Signal<string | null>;
  protected readonly inputAriaInvalid: import("@angular/core").Signal<string | null>;
  protected readonly initialFocusDate: import("@angular/core").Signal<Date>;
  private onChange;
  protected onTouched: () => void;
  constructor();
  writeValue(value: Date | string | null | undefined): void;
  registerOnChange(fn: (value: Date | null) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  validate(_control: AbstractControl): ValidationErrors | null;
  protected onManualInput(event: Event): void;
  protected onBlur(): void;
  protected toggleDialog(): void;
  protected onDateSelected(date: Date): void;
  protected onDialogClose(): void;
  protected onDialogBackdropClick(event: MouseEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<Datepicker, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Datepicker, "omm-datepicker", never, {
    "min": {
      "alias": "min";
      "required": false;
      "isSignal": true;
    };
    "locale": {
      "alias": "locale";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "ariaInvalid": {
      "alias": "ariaInvalid";
      "required": false;
      "isSignal": true;
    };
    "ariaDescribedby": {
      "alias": "ariaDescribedby";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * Locale-aware date utilities for the datepicker component.
 * Handles weekday ordering, date formatting/parsing, and locale-specific placeholders
 * using the `Intl` API.
 *
 * Every method takes an optional `locale`; without one it uses the app's UI locale
 * (see `UiLocale`), which follows ngx-translate language changes.
 */
export declare class DatepickerService {
  #private;
  /** The app-wide UI locale used when no `locale` is passed. */
  get resolvedLocale(): string;
  /** Returns the 7 weekday headers (narrow + long names) starting from the locale's first day of week. */
  getWeekdayHeaders(locale?: string): WeekdayHeader[];
  /** Returns first day of week: 1=Monday ... 7=Sunday */
  getFirstDayOfWeek(locale?: string): number;
  private getFirstDayFallback;
  /** Formats a date as a localized "Month Year" string (e.g. "April 2026"). */
  getMonthYearLabel(date: Date, locale?: string): string;
  /** Formats a date as a full localized string (e.g. "Friday, 3 April 2026"). */
  getFullDateLabel(date: Date, locale?: string): string;
  /** Formats a date for the text input, with a 4-digit year ("03.04.2026", "04/03/2026"). */
  formatDateForInput(date: Date, locale?: string): string;
  /** Returns a locale-specific date format placeholder (e.g. "DD.MM.YYYY" or "MM/DD/YYYY"). */
  getDateFormatPlaceholder(locale?: string): string;
  /**
   * Parses a typed date in the locale's day/month/year order, or ISO `yyyy-mm-dd`,
   * as a local date. Requires three numbers; 2-digit years fall within
   * [today − 80, today + 20] years. Returns `null` on failure.
   */
  parseDateFromInput(raw: string, locale?: string): Date | null;
  static ɵfac: i0.ɵɵFactoryDeclaration<DatepickerService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class FileDrop {
  fileDrop: import("@angular/core").OutputEmitterRef<File[]>;
  /** Overlay text; defaults to the translated "Upload and encrypt file". */
  label: import("@angular/core").InputSignal<string | undefined>;
  readonly icon: {
    upload: import("lucide-angular").LucideIconData;
  };
  onDragEnter(event: DragEvent): void;
  onDrop(event: DragEvent): void;
  onBodyDragOver(event: DragEvent): void;
  onBodyDrop(event: DragEvent): void;
  /**
   * The drag ended without crossing the overlay (dropped elsewhere, cancelled,
   * or left the window): hide the overlay. A dragleave whose relatedTarget is
   * null at (or past) the viewport edge leaves the window; the edge check keeps
   * engines that leave relatedTarget empty on every dragleave from hiding it.
   */
  onWindowDragLeave(event: DragEvent): void;
  onDragFinished(): void;
  dragLeave(event: DragEvent): void;
  active: import("@angular/core").WritableSignal<boolean>;
  onFileDrop(event: DragEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDrop, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDrop, "omm-file-drop", never, {
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
  }, {
    "fileDrop": "fileDrop";
  }, never, never, true, never>;
}
interface DragSelectOptions {
  disabled?: boolean;
  selectorColor?: string;
}
export declare class DragSelectItemDirective {
  #private;
  el: HTMLElement;
  static ɵfac: i0.ɵɵFactoryDeclaration<DragSelectItemDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<DragSelectItemDirective, "[yuvDragSelectItem]", never, {}, {}, never, never, true, never>;
}
export declare class DragSelect {
  #private;
  /** Pointer travel (px) before a press becomes a drag; less is a click. */
  static readonly DRAG_THRESHOLD_PX = 4;
  items: import("@angular/core").Signal<readonly DragSelectItemDirective[]>;
  selectables: import("@angular/core").InputSignal<readonly HTMLElement[] | undefined>;
  yuvDragSelect: import("@angular/core").InputSignal<DragSelectOptions | undefined>;
  /** The press passed the threshold and a drag began (the event that crossed it). */
  dragSelectStart: import("@angular/core").OutputEmitterRef<PointerEvent>;
  dragSelectChange: import("@angular/core").OutputEmitterRef<number[]>;
  dragSelect: import("@angular/core").OutputEmitterRef<number[]>;
  constructor();
  onPointerDown(event: PointerEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<DragSelect, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<DragSelect, "[ommDragSelect]", never, {
    "selectables": {
      "alias": "selectables";
      "required": false;
      "isSignal": true;
    };
    "yuvDragSelect": {
      "alias": "yuvDragSelect";
      "required": false;
      "isSignal": true;
    };
  }, {
    "dragSelectStart": "dragSelectStart";
    "dragSelectChange": "dragSelectChange";
    "dragSelect": "dragSelect";
  }, ["items"], never, true, never>;
}
export declare class ListItem<T> implements FocusableOption {
  #private;
  readonly value: import("@angular/core").InputSignal<T>;
  readonly disabledInput: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  get disabled(): boolean;
  /**
   * When false, the row cannot be selected: clicks/keyboard "activate" it
   * (e.g. navigate) instead of toggling selection, and drag-select / long-press
   * selection skip it. Still focusable for keyboard navigation.
   */
  readonly selectable: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  readonly list: List<T>;
  readonly el: HTMLElement;
  readonly index: import("@angular/core").Signal<number>;
  readonly isActive: import("@angular/core").Signal<boolean>;
  readonly isSelected: import("@angular/core").Signal<boolean>;
  static readonly LONG_PRESS_MS = 500;
  static readonly MOVE_TOLERANCE_PX = 10;
  focus(): void;
  getLabel(): string;
  onClick(event: MouseEvent): void;
  onDblClick(event: MouseEvent): void;
  onFocus(): void;
  onPointerDown(event: PointerEvent): void;
  onPointerMove(event: PointerEvent): void;
  onPointerEnd(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ListItem<any>, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<ListItem<any>, "[ommListItem]", ["ommListItem"], {
    "value": {
      "alias": "ommListItem";
      "required": true;
      "isSignal": true;
    };
    "disabledInput": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "selectable": {
      "alias": "selectable";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, [{
    directive: typeof DragSelectItemDirective;
    inputs: {};
    outputs: {};
  }]>;
}
export declare class List<T> {
  #private;
  multi: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  /**
   * When true, a plain click (no modifier, not in selection mode) activates the
   * item instead of replacing the selection. Modifier-click, shift-range,
   * drag-select and long-press still select as usual. Lets a multi-select list
   * keep "click to open" semantics (e.g. a photo grid). Default false.
   */
  activateOnClick: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  /**
   * Keeps rows selected across re-creation. By default the selection follows
   * row instances, so a row that the `@for` re-creates (because its `track`
   * expression changed, e.g. an id plus an updated-at stamp) drops out of the
   * selection. With a key, a new row whose value has the key of a selected
   * row that went away takes its place. Example: `[selectionKey]="byId"` with
   * `byId = (item: Photo) => item.id`.
   */
  selectionKey: import("@angular/core").InputSignal<((value: T) => unknown) | null>;
  itemActivate: import("@angular/core").OutputEmitterRef<T>;
  selectionChange: import("@angular/core").OutputEmitterRef<T[]>;
  selectionModeChange: import("@angular/core").OutputEmitterRef<boolean>;
  isTouch: import("@angular/core").WritableSignal<boolean>;
  items: import("@angular/core").Signal<readonly ListItem<T>[]>;
  selectableEls: import("@angular/core").Signal<HTMLElement[]>;
  activeIndex: import("@angular/core").WritableSignal<number>;
  /** Positions of the selected rows in the current `items()`. */
  readonly selection: import("@angular/core").Signal<ReadonlySet<number>>;
  readonly selectionMode: import("@angular/core").WritableSignal<boolean>;
  /** Row under the pointer, or -1. Drives the hover highlight. */
  protected readonly highlightIndex: import("@angular/core").WritableSignal<number>;
  private readonly container;
  private readonly highlight;
  keyManager: FocusKeyManager<ListItem<T>>;
  isSelected(index: number): boolean;
  /** Whether this row is selected. */
  isItemSelected(item: ListItem<T>): boolean;
  /**
   * Makes a row the active (tabbable) one without focusing it, and moves the
   * key manager along, so arrow keys continue from there.
   */
  setActiveIndex(index: number): void;
  onKeyDown(event: KeyboardEvent): void;
  handleItemClick(index: number, event: MouseEvent): void;
  /**
   * Click on a row's `ommListItemToggle`: toggles the row, or with shift adds
   * the range from the anchor. Leaves the rest of the selection untouched.
   */
  handleToggleClick(index: number, event: MouseEvent): void;
  handleItemActivate(index: number): void;
  selectItem(index: number): void;
  clearSelection(): void;
  enterSelectionMode(index: number): void;
  exitSelectionMode(): void;
  /** A drag passed the threshold: with Ctrl/Meta held it adds to the selection. */
  onDragSelectStart(event: PointerEvent): void;
  onDragSelectChange(indices: number[]): void;
  /**
   * Pointer moved onto something inside the list: move the hover highlight to
   * the row it belongs to. Its edges transition on different springs depending
   * on the direction (list.scss), which makes it stretch between rows, as in
   * omm-select. Touch has no hover, so it is left out.
   */
  protected onPointerOver(event: PointerEvent): void;
  /**
   * A row got keyboard focus (arrows, Home/End, type-ahead, Tab): the highlight
   * travels there too. Focus from a click isn't :focus-visible, so the pointer
   * keeps the say for mouse users.
   */
  protected onFocusIn(event: FocusEvent): void;
  /** Focus left the list: drop a keyboard highlight, but not one under the pointer. */
  protected onFocusOut(event: FocusEvent): void;
  hideHighlight(): void;
  /** Whether the keyboard (not the pointer) put the highlight where it is. */
  protected readonly highlightByKeyboard: import("@angular/core").WritableSignal<boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<List<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<List<any>, "omm-list", never, {
    "multi": {
      "alias": "multi";
      "required": false;
      "isSignal": true;
    };
    "activateOnClick": {
      "alias": "activateOnClick";
      "required": false;
      "isSignal": true;
    };
    "selectionKey": {
      "alias": "selectionKey";
      "required": false;
      "isSignal": true;
    };
  }, {
    "itemActivate": "itemActivate";
    "selectionChange": "selectionChange";
    "selectionModeChange": "selectionModeChange";
  }, ["items"], ["*"], true, never>;
}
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
export declare class ListItemToggle {
  #private;
  onClick(event: MouseEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ListItemToggle, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<ListItemToggle, "[ommListItemToggle]", never, {}, {}, never, never, true, never>;
}
interface SelectOption<T> {
  label: string;
  disabled?: boolean;
  value: T;
}
/**
 * Select with spring motion, all of it in CSS (see select.scss): the menu
 * drops open with a little overshoot, rows fall in one after another, the
 * highlight stretches between rows, and a picked value draws its check and
 * rolls up into the trigger. This class only tells the CSS where the
 * highlight goes and which way it is moving.
 */
export declare class Select<T = any> implements ControlValueAccessor, Validator {
  #private;
  readonly options: import("@angular/core").InputSignal<SelectOption<T>[]>;
  readonly required: import("@angular/core").InputSignal<boolean>;
  readonly disabled: import("@angular/core").InputSignal<boolean>;
  readonly placeholder: import("@angular/core").InputSignal<string>;
  /**
   * Accessible name of the select, for when no visible label names it. Screen
   * readers announce it together with the current value ("Category, Food").
   */
  readonly ariaLabel: import("@angular/core").InputSignal<string | undefined>;
  readonly selectionChange: import("@angular/core").OutputEmitterRef<T | null>;
  /** Disabled by the `disabled` input or by a disabled form control. */
  protected readonly isDisabled: import("@angular/core").Signal<boolean>;
  readonly optionsContainerMaxHeight = 300;
  /** Rows after this many enter together, so long lists don't trickle in. */
  protected readonly maxStagger = 8;
  private readonly uid;
  protected readonly isOpen: import("@angular/core").WritableSignal<boolean>;
  protected readonly selectedValue: import("@angular/core").WritableSignal<T | null>;
  protected readonly highlightedIndex: import("@angular/core").WritableSignal<number>;
  /** Set when an option was picked: the menu lingers a moment so its check can draw. */
  protected readonly picked: import("@angular/core").WritableSignal<boolean>;
  protected readonly rollIn: import("@angular/core").Signal<"" | "select-roll-in">;
  protected readonly triggerButton: import("@angular/core").Signal<ElementRef<HTMLButtonElement>>;
  protected readonly dropdown: import("@angular/core").Signal<ElementRef<HTMLDialogElement>>;
  private readonly highlight;
  private readonly optionEls;
  protected chevronIcon: import("lucide-angular").LucideIconData;
  protected readonly triggerButtonId: string;
  protected readonly dropdownId: string;
  protected readonly listboxId: string;
  protected readonly labelId: string;
  protected readonly valueId: string;
  protected readonly displayValue: import("@angular/core").Signal<string>;
  private onChange;
  private onValidatorChange;
  private onTouched;
  constructor();
  writeValue(value: T): void;
  registerOnChange(fn: (value: T | null) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  validate(_: AbstractControl): ValidationErrors | null;
  registerOnValidatorChange(fn: () => void): void;
  protected onTriggerClick(): void;
  protected onTriggerKeydown(event: KeyboardEvent): void;
  protected onOptionClick(option: SelectOption<T>, evt: Event): void;
  protected onOptionPointer(index: number): void;
  protected onOptionKeydown(event: KeyboardEvent): void;
  protected onDialogClick(event: MouseEvent): void;
  protected closeDropdown(): void;
  protected getOptionId(flatIndex: number): string;
  protected isOptionHighlighted(flatIndex: number): boolean;
  protected isSelected(option: SelectOption<T>): boolean;
  static ɵfac: i0.ɵɵFactoryDeclaration<Select<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Select<any>, "omm-select", never, {
    "options": {
      "alias": "options";
      "required": true;
      "isSignal": true;
    };
    "required": {
      "alias": "required";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
  }, {
    "selectionChange": "selectionChange";
  }, never, never, true, never>;
}
interface TreeNode {
  id: string;
  name: string;
  parentId?: string;
}
interface CollectionTreeLabels {
  addChild?: string;
  delete?: string;
  deleteTitle?: string;
  deleteMessage?: string;
}
interface FlatNode {
  node: TreeNode;
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
}
export declare class CollectionTree {
  #private;
  readonly nodes: import("@angular/core").InputSignal<readonly TreeNode[]>;
  readonly editable: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  readonly selectedId: import("@angular/core").ModelSignal<string | undefined>;
  readonly labels: import("@angular/core").InputSignal<CollectionTreeLabels>;
  readonly addRequest: import("@angular/core").OutputEmitterRef<{
    parentId?: string;
  }>;
  readonly renameRequest: import("@angular/core").OutputEmitterRef<{
    id: string;
    name: string;
  }>;
  readonly deleteRequest: import("@angular/core").OutputEmitterRef<{
    id: string;
  }>;
  protected readonly addIcon: import("lucide-angular").LucideIconData;
  protected readonly deleteIcon: import("lucide-angular").LucideIconData;
  protected readonly chevronDownIcon: import("lucide-angular").LucideIconData;
  protected readonly chevronRightIcon: import("lucide-angular").LucideIconData;
  protected readonly expanded: import("@angular/core").WritableSignal<ReadonlySet<string>>;
  protected readonly activeId: import("@angular/core").WritableSignal<string | undefined>;
  protected readonly menuOpenFor: import("@angular/core").WritableSignal<string | undefined>;
  /**
   * When set (via {@link editNode}), the next render focuses and selects the
   * name input for that node id, then clears this signal. Used to start
   * inline editing right after the consumer creates a new node.
   */
  protected readonly pendingEditId: import("@angular/core").WritableSignal<string | undefined>;
  protected readonly rowEls: import("@angular/core").Signal<readonly ElementRef<HTMLLIElement>[]>;
  /** Row (node id) the hover highlight sits on, or undefined. */
  protected readonly highlightId: import("@angular/core").WritableSignal<string | undefined>;
  /** Whether the keyboard (not the pointer) put the highlight where it is. */
  protected readonly highlightByKeyboard: import("@angular/core").WritableSignal<boolean>;
  private readonly highlight;
  protected readonly flat: import("@angular/core").Signal<FlatNode[]>;
  /** Imperative API: focus a row's name input so the user can rename it. */
  editNode(id: string): void;
  protected toggleExpanded(id: string, event?: Event): void;
  protected onRowClick(node: TreeNode): void;
  protected onNameClick(node: TreeNode, event: Event): void;
  protected onAddChild(parentId: string, event: Event): void;
  protected onDeleteClick(node: TreeNode): Promise<void>;
  protected onNameInputCommit(node: TreeNode, event: Event): void;
  protected onNameInputKeydown(node: TreeNode, event: KeyboardEvent): void;
  protected onNameInputFocus(id: string): void;
  protected onHostKeydown(event: KeyboardEvent): void;
  /**
   * Pointer moved onto something inside the tree: move the hover highlight to
   * the row it belongs to. Its edges transition on different springs depending
   * on the direction (scss), which makes it stretch between rows, as in
   * omm-list and omm-select. Touch has no hover, so it is left out.
   */
  protected onPointerOver(event: PointerEvent): void;
  /**
   * A row, or its name input in editable mode, got keyboard focus: the
   * highlight travels there too. A row focused by a click isn't
   * :focus-visible, so the pointer keeps the say for mouse users.
   */
  protected onFocusIn(event: FocusEvent): void;
  /** Focus left the tree: drop a keyboard highlight, but not one under the pointer. */
  protected onFocusOut(event: FocusEvent): void;
  protected hideHighlight(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<CollectionTree, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CollectionTree, "omm-collection-tree", never, {
    "nodes": {
      "alias": "nodes";
      "required": true;
      "isSignal": true;
    };
    "editable": {
      "alias": "editable";
      "required": false;
      "isSignal": true;
    };
    "selectedId": {
      "alias": "selectedId";
      "required": false;
      "isSignal": true;
    };
    "labels": {
      "alias": "labels";
      "required": false;
      "isSignal": true;
    };
  }, {
    "selectedId": "selectedIdChange";
    "addRequest": "addRequest";
    "renameRequest": "renameRequest";
    "deleteRequest": "deleteRequest";
  }, never, never, true, never>;
}
export declare class TagsInput {
  #private;
  disabled: import("@angular/core").WritableSignal<boolean>;
  allTags: import("@angular/core").InputSignal<string[]>;
  tagRemoveIcon: import("lucide-angular").LucideIconData;
  options: import("@angular/core").Signal<readonly Option<any>[]>;
  private readonly listbox;
  private readonly inputRef;
  query: import("@angular/core").WritableSignal<string>;
  /** Whether the suggestions are open. ngCombobox drives it: typing and ArrowDown open, Escape and blur close. */
  expanded: import("@angular/core").WritableSignal<boolean>;
  /**
   * True once the user has moved into the suggestions with the arrow keys.
   *
   * This is a free-text field first: Enter adds what was typed, and a suggestion
   * is only taken once the user has gone looking for one. The listbox, however,
   * always has an active option (its first, as soon as it renders), so whether
   * an option is active cannot be the test. This is. Typing again, or adding a
   * tag, resets it.
   */
  navigated: import("@angular/core").WritableSignal<boolean>;
  tags: import("@angular/core").WritableSignal<string[]>;
  /**
   * True once the user has added or removed a tag; chips then pop in and shrink
   * away. A value written by the form (load, reset) clears it, so those chips
   * just appear.
   */
  userEdit: import("@angular/core").WritableSignal<boolean>;
  tagSuggestions: import("@angular/core").Signal<string[]>;
  constructor();
  writeValue(value: string[] | null): void;
  registerOnChange(fn: (val: string[]) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  onBlur(): void;
  onEnter(evt: Event): void;
  addTag(tag: string): void;
  removeTag(index: number): void;
  onBackspace(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TagsInput, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagsInput, "omm-tags-input", never, {
    "allTags": {
      "alias": "allTags";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** 0 too short, 1 weak, 2 fair, 3 good, 4 strong. */
type PassphraseScore = 0 | 1 | 2 | 3 | 4;
/** Below this many characters a passphrase is "too short", whatever it contains. */
export declare const PASSPHRASE_MIN_LENGTH = 8;
/**
 * Rates how hard a passphrase is to guess. A small, dictionary-free estimate:
 * each run of letters, digits or symbols adds its length × the bits of its
 * character set, characters that only continue a pattern (`aaa`, `abc`,
 * `123`, `qwe`) add almost nothing, and word phrases get a small bonus per
 * word. Runs only on the device; nothing is stored or sent.
 */
export declare function ratePassphrase(value: string | null | undefined): PassphraseScore;
/** Bits of entropy estimated for a passphrase (exported for tuning and tests). */
export declare function estimatePassphraseBits(value: string): number;
/**
 * Marks content projected into `omm-new-passphrase` that belongs next to the
 * confirmation field, e.g. the submit button. With it, the confirmation row
 * becomes an `inline-submit` row.
 */
export declare class ConfirmAction {
  static ɵfac: i0.ɵɵFactoryDeclaration<ConfirmAction, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<ConfirmAction, "[ommConfirmAction]", never, {}, {}, never, never, true, never>;
}
/** Where the confirmation stands: nothing to say yet, identical, or wrong. */
type PassphraseMatch = 'none' | 'match' | 'mismatch';
/**
 * The fields for setting a new passphrase: the passphrase with a strength
 * meter, its confirmation with live match feedback, and an eye that shows or
 * hides both. Motion from the "Password Strength" study (designbookmark.com/motion).
 *
 * The form control's value is the passphrase. The component owns the
 * confirmation and reports `required` while the passphrase is empty and
 * `passphraseMismatch` until the confirmation equals it. Strength only warns,
 * unless `minScore` is set: then a weaker passphrase reports `passphraseTooWeak`.
 *
 * ```html
 * <omm-new-passphrase formControlName="pwd" [placeholder]="…" [confirmPlaceholder]="…" autofocus>
 *   <button ommConfirmAction type="submit">Create</button>
 * </omm-new-passphrase>
 * ```
 */
export declare class NewPassphrase implements ControlValueAccessor, Validator {
  #private;
  /** Visible label above the passphrase field. */
  readonly label: import("@angular/core").InputSignal<string | undefined>;
  /** Visible label above the confirmation field. */
  readonly confirmLabel: import("@angular/core").InputSignal<string | undefined>;
  /** Placeholder of the passphrase field, for layouts without labels. */
  readonly placeholder: import("@angular/core").InputSignal<string>;
  /** Placeholder of the confirmation field. */
  readonly confirmPlaceholder: import("@angular/core").InputSignal<string>;
  /** Focuses the passphrase field once it is on screen. */
  readonly autofocus: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  /**
   * The lowest strength score (0–4) the passphrase must reach. Below it the
   * control is invalid (`passphraseTooWeak`) and the hint says so. 0, the
   * default, keeps the meter advisory.
   */
  readonly minScore: import("@angular/core").InputSignal<number>;
  protected readonly value: import("@angular/core").WritableSignal<string>;
  protected readonly confirmation: import("@angular/core").WritableSignal<string>;
  protected readonly disabled: import("@angular/core").WritableSignal<boolean>;
  protected readonly revealed: import("@angular/core").WritableSignal<boolean>;
  readonly score: import("@angular/core").Signal<PassphraseScore>;
  protected readonly strengthKey: import("@angular/core").Signal<string>;
  /** True while a typed passphrase is below {@link minScore}. */
  protected readonly tooWeak: import("@angular/core").Signal<boolean>;
  readonly match: import("@angular/core").Signal<PassphraseMatch>;
  /** The match message, as a list so a new message is a new element that rises in. */
  protected readonly matchMessages: import("@angular/core").Signal<string[]>;
  protected readonly hasAction: import("@angular/core").Signal<boolean>;
  private readonly action;
  private readonly passphraseInput;
  protected readonly riseIn: import("@angular/core").Signal<"" | "np-rise-in">;
  protected readonly passphraseId: string;
  protected readonly confirmId: string;
  protected readonly strengthId: string;
  protected readonly hintId: string;
  protected readonly matchId: string;
  protected readonly bars: number[];
  constructor();
  writeValue(value: string | null): void;
  registerOnChange(fn: (value: string) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  validate(control: AbstractControl<string | null>): ValidationErrors | null;
  registerOnValidatorChange(fn: () => void): void;
  protected onPassphraseInput(value: string): void;
  protected onConfirmationInput(value: string): void;
  protected onBlur(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<NewPassphrase, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NewPassphrase, "omm-new-passphrase", never, {
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "confirmLabel": {
      "alias": "confirmLabel";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "confirmPlaceholder": {
      "alias": "confirmPlaceholder";
      "required": false;
      "isSignal": true;
    };
    "autofocus": {
      "alias": "autofocus";
      "required": false;
      "isSignal": true;
    };
    "minScore": {
      "alias": "minScore";
      "required": false;
      "isSignal": true;
    };
  }, {}, ["action"], ["[ommConfirmAction]"], true, never>;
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
export declare class RevealToggle {
  /** The inputs to show or hide together. */
  readonly for: import("@angular/core").InputSignal<HTMLInputElement[]>;
  /** True while the inputs show their text. */
  readonly revealed: import("@angular/core").ModelSignal<boolean>;
  readonly disabled: import("@angular/core").InputSignal<boolean>;
  protected readonly controls: import("@angular/core").Signal<string | null>;
  protected readonly labelKey: import("@angular/core").Signal<"omm.ui.reveal-toggle.hide" | "omm.ui.reveal-toggle.show">;
  constructor();
  protected toggle(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<RevealToggle, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RevealToggle, "omm-reveal-toggle", never, {
    "for": {
      "alias": "for";
      "required": false;
      "isSignal": true;
    };
    "revealed": {
      "alias": "revealed";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
  }, {
    "revealed": "revealedChange";
  }, never, never, true, never>;
}
type ThemeMode = 'light' | 'dark' | 'system';
export declare class ThemeService {
  #private;
  readonly mode: import("@angular/core").WritableSignal<ThemeMode>;
  readonly resolved: import("@angular/core").WritableSignal<"light" | "dark">;
  init(): void;
  setMode(mode: ThemeMode): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ThemeService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
interface ThemeToggleLabels {
  light: string;
  dark: string;
  system: string;
}
export declare class ThemeToggle {
  #private;
  readonly labels: import("@angular/core").InputSignal<ThemeToggleLabels>;
  protected readonly mode: import("@angular/core").WritableSignal<ThemeMode>;
  protected readonly options: import("@angular/core").Signal<ButtonToggleOption<ThemeMode>[]>;
  protected setMode(mode: ThemeMode): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ThemeToggle, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThemeToggle, "omm-theme-toggle", never, {
    "labels": {
      "alias": "labels";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
type ToastType = 'success' | 'error' | 'info' | 'warning';
interface ToastOptions {
  /** Milliseconds before the toast goes away. Ignored if sticky or if it has actions. */
  duration?: number;
  /** Stays until the user dismisses it. Toasts with actions are always sticky. */
  sticky?: boolean;
  action?: ToastAction;
  /** Several actions, shown side by side — combined with `action` if both are given. */
  actions?: ToastAction[];
}
interface ToastAction {
  label: string;
  callback: () => void;
}
/** A toast as `<omm-toaster>` renders it. */
interface Toast {
  id: number;
  message: string;
  type: ToastType;
  actions: ToastAction[];
  sticky: boolean;
}
/** Returned by `ToastService.toast()`, to take a toast away early. */
interface ToastRef {
  id: number;
  dismiss(): void;
}
/**
 * Keeps the list of toasts. `<omm-toaster>` renders them as a stack, so place
 * one in the app's root template.
 *
 * Timed toasts pause while the stack is open (hovered, focused or tapped), so
 * nothing disappears while the user is reading it.
 */
export declare class ToastService {
  #private;
  /** Newest first. */
  readonly toasts: import("@angular/core").Signal<Toast[]>;
  /**
   * Shows a toast.
   * @param message - Plain text; it is never parsed as HTML.
   * @param type - Visual style.
   * @param options - Duration, sticky mode and actions.
   */
  toast(message: string, type?: ToastType, options?: ToastOptions): ToastRef;
  /** Takes a toast away. Unknown or already dismissed ids are ignored. */
  dismiss(id: number): void;
  /** Stops every countdown; `resume()` continues each with the time it had left. */
  pause(): void;
  resume(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ToastService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
interface Slot {
  transform: string;
  clip: string;
  /** Behind the front toast while collapsed: only its edge shows. */
  muted: boolean;
  /** Further back than VISIBLE_BEHIND while collapsed. */
  hidden: boolean;
}
export declare class Toaster {
  #private;
  /** Accessible name of each toast's × button. Defaults to the translated `omm.ui.toaster.dismiss`. */
  readonly dismissLabel: import("@angular/core").InputSignal<string | undefined>;
  protected readonly service: ToastService;
  private readonly items;
  protected readonly toasts: import("@angular/core").Signal<Toast[]>;
  protected readonly regionLabel: import("@angular/core").Signal<any>;
  /** No `ariaNotify()`: new toasts are announced through a live region holding only their text. */
  protected readonly liveRegion: boolean;
  /** The live region's text (fallback path only). */
  protected readonly announcement: import("@angular/core").WritableSignal<string>;
  protected readonly expanded: import("@angular/core").Signal<boolean>;
  protected readonly slots: import("@angular/core").Signal<Slot[]>;
  protected readonly stackHeight: import("@angular/core").Signal<number>;
  constructor();
  protected onPointerEnter(event: PointerEvent): void;
  protected onPointerLeave(event: PointerEvent): void;
  protected onFocusIn(): void;
  protected onFocusOut(event: FocusEvent): void;
  protected onStackClick(event: MouseEvent): void;
  protected onDocumentPointerDown(event: PointerEvent): void;
  protected close(toast: Toast, event: Event): void;
  protected run(toast: Toast, action: ToastAction): void;
  /** Plays the exit chosen in #dismiss, then lets Angular remove the element. */
  protected leave(event: AnimationCallbackEvent): void;
  protected onPointerDown(event: PointerEvent, toast: Toast, depth: number): void;
  protected onPointerMove(event: PointerEvent): void;
  protected onPointerUp(event: PointerEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<Toaster, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Toaster, "omm-toaster", never, {
    "dismissLabel": {
      "alias": "dismissLabel";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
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
type OrbMode = 'thinking' | 'working' | 'connecting';
/** Tunable numbers of one orb; which keys exist depends on the mode (see ORB_DEFAULTS). */
type OrbOptions = Record<string, number>;
/** Every option of each mode with its unscaled default. */
export declare const ORB_DEFAULTS: Record<OrbMode, OrbOptions>;
/** Options that must be whole numbers. */
export declare const ORB_INTEGER_OPTIONS: Set<string>;
/**
 * The options and speed tuned for the nearest of 64, 32 and 20 px: counts and
 * radii of the defaults scaled by that size's preset.
 */
export declare function resolveOrb(mode: OrbMode, size: number): {
  speed: number;
  opts: OrbOptions;
};
type ThinkingOrbState = OrbMode;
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
export declare class ThinkingOrb {
  readonly state: import("@angular/core").InputSignal<OrbMode>;
  /** Diameter in px. */
  readonly size: import("@angular/core").InputSignal<number>;
  /** Multiplier on the animation speed. */
  readonly speed: import("@angular/core").InputSignal<number>;
  /** Frames drawn per second, at most the screen's rate. */
  readonly fps: import("@angular/core").InputSignal<number>;
  /** Freezes the current frame. */
  readonly paused: import("@angular/core").InputSignal<boolean>;
  /** Overrides options of the size's tuning, e.g. `{ nodeN: 50 }`; see `ORB_DEFAULTS`. */
  readonly opts: import("@angular/core").InputSignal<OrbOptions | undefined>;
  /** Replaces the state's default label, e.g. "Unlocking vault". */
  readonly label: import("@angular/core").InputSignal<string | undefined>;
  protected readonly labelKey: import("@angular/core").Signal<string>;
  private readonly host;
  private readonly canvas;
  private readonly orb;
  private readonly onScreen;
  private readonly reducedMotion;
  private readonly rendered;
  private ctx;
  /** The host's colour as RGB; read again only after `color` changes. */
  private ink;
  private raf;
  private t;
  private last;
  constructor();
  protected redrawIfStill(): void;
  private start;
  private stop;
  private draw;
  static ɵfac: i0.ɵɵFactoryDeclaration<ThinkingOrb, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThinkingOrb, "omm-thinking-orb", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "speed": {
      "alias": "speed";
      "required": false;
      "isSignal": true;
    };
    "fps": {
      "alias": "fps";
      "required": false;
      "isSignal": true;
    };
    "paused": {
      "alias": "paused";
      "required": false;
      "isSignal": true;
    };
    "opts": {
      "alias": "opts";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
interface ConfirmBaseOptions {
  title?: string;
  rejectLabel?: string;
  /** Label of an optional checkbox rendered above the buttons. */
  optionLabel?: string;
  optionDefault?: boolean;
}
/**
 * Options for {@link ConfirmService.confirmWithOption}. A `danger` confirm
 * guards something destructive, so its button must name the action
 * ("Delete", "Remove", "Overwrite"); the type makes `confirmLabel` required
 * there instead of falling back to a generic "Confirm".
 */
type ConfirmOptions = ConfirmBaseOptions & ({
  danger?: false;
  confirmLabel?: string;
} | {
  danger: true;
  confirmLabel: string;
});
/**
 * Displays a native HTML `<dialog>` confirmation prompt and resolves
 * a promise with the user's choice (`true` for confirm, `false` for reject).
 */
export declare class ConfirmService {
  private translate;
  /**
   * Asks before something destructive (delete, remove, overwrite): the dialog
   * gets the danger style and the confirm button says what will happen.
   * @param message - Body text displayed inside the dialog.
   * @param confirmLabel - Names the action, e.g. the translated "Delete".
   * @returns `true` if the user confirmed, `false` otherwise.
   */
  confirmDestructive(message: string, confirmLabel: string, opts?: Omit<ConfirmBaseOptions, 'optionLabel' | 'optionDefault'>): Promise<boolean>;
  /**
   * Shows a modal confirmation dialog and returns a promise that resolves to the user's choice.
   * Not for destructive actions; use {@link confirmDestructive} for those.
   * @param message - Body text displayed inside the dialog.
   * @param title - Optional heading shown above the message.
   * @param confirmLabel - Custom label for the confirm button (defaults to translated "Confirm").
   * @param rejectLabel - Custom label for the reject button (defaults to translated "Reject").
   * @returns `true` if the user confirmed, `false` otherwise.
   */
  confirm(message: string, title?: string, confirmLabel?: string, rejectLabel?: string): Promise<boolean>;
  /**
   * Like `confirm`, but supports an optional checkbox rendered above the buttons.
   * Returns both the confirm result and the checkbox state.
   */
  confirmWithOption(message: string, opts?: ConfirmOptions): Promise<{
    confirmed: boolean;
    optionChecked: boolean;
  }>;
  static ɵfac: i0.ɵɵFactoryDeclaration<ConfirmService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
type Breakpoint = 'phone' | 'tablet' | 'desktop';
export declare class EnvironmentService {
  #private;
  readonly breakpoint: import("@angular/core").WritableSignal<Breakpoint>;
  readonly isTouch: import("@angular/core").WritableSignal<boolean>;
  readonly virtualKeyboardVisible: import("@angular/core").WritableSignal<boolean>;
  init(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<EnvironmentService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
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
export declare function resolveUiLocale(sources: {
  explicit?: string | null;
  translateLang?: string | null;
  localeId?: string | null;
  navigatorLang?: string | null;
}): string;
/**
 * The app-wide UI locale (see {@link resolveUiLocale}). Follows ngx-translate's
 * `onLangChange`; works without a `TranslateService` too.
 */
export declare class UiLocale {
  #private;
  /** The resolved locale, without a component override. */
  readonly current: Signal<string>;
  constructor();
  /** `explicit` if it is a valid locale tag, else {@link current}. */
  resolve(explicit?: string | null): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<UiLocale, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/** A signal of the locale a component should use, given its own `locale` input. */
export declare function injectUiLocale(explicit: () => string | null | undefined): Signal<string>;
/** Fraction digits a currency uses (EUR 2, JPY 0). Falls back to 2. */
export declare function currencyFractionDigits(currency: string, locale?: string): number;
/** Formats an amount as a plain localized number with the given fraction digits. */
export declare function formatAmount(value: number, locale: string, fractionDigits?: number, useGrouping?: boolean): string;
interface ParseAmountOptions {
  /** Locale whose decimal and group separators are expected. */
  locale: string;
  /** Round to this many fraction digits (default 2). */
  fractionDigits?: number;
  /** ISO code; its symbol (e.g. `CHF`, `kr`) is stripped as well. */
  currency?: string;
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
export declare function parseAmount(raw: string | null | undefined, options: ParseAmountOptions): number | null;
/**
 * Turns a plain `<input>` into a currency field: `formControl`/`ngModel` see
 * `number | null`, the text is formatted on blur and shown ungrouped while editing.
 * Parsing and locale follow the same rules as `<omm-currency-input>`.
 *
 * ```html
 * <input ommCurrencyInput currency="USD" [formControl]="amount" />
 * ```
 */
export declare class CurrencyInputDirective implements ControlValueAccessor, Validator {
  #private;
  readonly currency: import("@angular/core").InputSignal<string>;
  /** BCP 47 locale for display and parsing. Defaults to the app's UI locale. */
  readonly locale: import("@angular/core").InputSignal<string | null>;
  protected readonly resolvedLocale: import("@angular/core").Signal<string>;
  private readonly fractionDigits;
  private readonly value;
  private focused;
  private onChange;
  private onTouched;
  constructor();
  writeValue(value: number | null | undefined): void;
  registerOnChange(fn: (value: number | null) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  validate(_control: AbstractControl): ValidationErrors | null;
  protected onFocus(): void;
  protected onInput(): void;
  protected onBlur(): void;
  private setText;
  private formatNumber;
  private formatPlain;
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyInputDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<CurrencyInputDirective, "input[ommCurrencyInput]", never, {
    "currency": {
      "alias": "currency";
      "required": false;
      "isSignal": true;
    };
    "locale": {
      "alias": "locale";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * Grows a textarea with its content up to 240px, then scrolls. CSS
 * `field-sizing: content` does this where supported; elsewhere a script
 * measures the content on every input.
 */
export declare class GrowingTextarea {
  #private;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<GrowingTextarea, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<GrowingTextarea, "textarea[ommGrow]", never, {}, {}, never, never, true, never>;
}
type TooltipPosition = 'top' | 'right' | 'bottom' | 'left' | 'block-start' | 'inline-end' | 'block-end' | 'inline-start';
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
export declare class Tooltip {
  #private;
  readonly ommTooltip: import("@angular/core").InputSignal<string>;
  readonly tipPosition: import("@angular/core").InputSignal<TooltipPosition | undefined>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<Tooltip, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<Tooltip, "[ommTooltip]", never, {
    "ommTooltip": {
      "alias": "ommTooltip";
      "required": true;
      "isSignal": true;
    };
    "tipPosition": {
      "alias": "tipPosition";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export type { ActionBarAction, ActionBarGroupPosition, ActionWeight, Breakpoint, ButtonToggleOption, CalendarDay, CollectionTreeLabels, ConfirmOptions, DragSelectOptions, OrbOptions, ParseAmountOptions, PassphraseMatch, PassphraseScore, SelectOption, ThemeMode, ThemeToggleLabels, ThinkingOrbState, Toast, ToastAction, ToastOptions, ToastRef, ToastType, TooltipPosition, TreeNode, WeekdayHeader };
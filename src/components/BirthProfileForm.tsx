import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { SoftCard } from './SoftCard';
import { PrimaryButton } from './PrimaryButton';
import { formatInterpretedDate, interpretBirthDate } from '../utils/dateConversion';
import { locationService } from '../utils/locationService';
import { formatOffset, timezoneService } from '../utils/timezoneService';
import type { BirthPlaceSearchResult } from '../utils/locationService';
import type { BirthProfileInput, Language } from '../types';

interface BirthProfileFormProps {
  language: Language;
  onSubmit: (profile: BirthProfileInput) => void;
  onBack: () => void;
}

const CALENDAR_TYPE = 'CE';

export function BirthProfileForm({ language, onSubmit, onBack }: BirthProfileFormProps) {
  const isThai = language === 'th';
  const [birthDateCe, setBirthDateCe] = useState('');
  const [birthTimeKnown, setBirthTimeKnown] = useState(true);
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [selectedPlaceId, setSelectedPlaceId] = useState('');
  const [timezone, setTimezone] = useState('');
  const [timezoneOffsetHours, setTimezoneOffsetHours] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [manualEdit, setManualEdit] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [error, setError] = useState('');

  const interpretedDate = useMemo(() => interpretBirthDate(birthDateCe, CALENDAR_TYPE), [birthDateCe]);
  const suggestions = useMemo(
    () => locationService.searchBirthPlace(birthPlace, language).slice(0, 5),
    [birthPlace, language],
  );
  const popularPlaces = useMemo(() => locationService.searchBirthPlace('', language).slice(0, 4), [language]);
  const effectiveTime = birthTimeKnown ? birthTime : '';
  const offset = timezoneService.getOffsetForDateTime(timezone, birthDateCe, CALENDAR_TYPE, effectiveTime);
  const calculationStatus = getCalculationStatus({
    birthTime: effectiveTime,
    birthPlace,
    timezone,
    timezoneOffsetHours,
    latitude,
    longitude,
    selectedPlaceId,
  });
  const datePreview = getDatePreview(birthDateCe, interpretedDate, isThai);
  const detailLine =
    birthPlace && timezone && latitude && longitude
      ? `${birthPlace} - ${timezone} - ${
          offset?.label ?? (timezoneOffsetHours ? formatOffset(Number(timezoneOffsetHours)) : 'UTC offset pending')
        } - ${latitude}, ${longitude}`
      : isThai
        ? 'เลือกสถานที่เกิดเพื่อเติมรายละเอียดการคำนวณ'
        : 'Choose a birth place to fill calculation details.';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const interpreted = interpretBirthDate(birthDateCe, CALENDAR_TYPE);

    if (!interpreted) {
      setError(isThai ? 'โปรดเลือกวันเกิดให้ถูกต้อง' : 'Please choose a valid birth date.');
      return;
    }

    if (birthTimeKnown && birthTime && !isValidTime(birthTime)) {
      setError(
        isThai
          ? 'โปรดกรอกเวลาเกิดในรูปแบบ 24 ชั่วโมง เช่น 09:30 หรือ 18:45'
          : 'Please enter birth time in 24-hour format, such as 09:30 or 18:45.',
      );
      return;
    }

    const exactPlace = locationService.findByExactLabel(birthPlace);
    const effectiveTimezone = exactPlace && !manualEdit ? exactPlace.timezone : timezone;
    const effectiveLatitude = exactPlace && !manualEdit ? String(exactPlace.latitude) : latitude;
    const effectiveLongitude = exactPlace && !manualEdit ? String(exactPlace.longitude) : longitude;
    const effectiveOffset = timezoneService.getOffsetForDateTime(
      effectiveTimezone,
      birthDateCe,
      CALENDAR_TYPE,
      effectiveTime,
    );
    const effectiveOffsetHours =
      effectiveOffset?.offsetHours ?? (exactPlace && !manualEdit ? exactPlace.defaultUtcOffsetHours : timezoneOffsetHours);

    if (birthPlace.trim() && !selectedPlaceId && !exactPlace && !manualEdit) {
      setError(
        isThai
          ? 'ไม่พบสถานที่เกิดนี้โดยอัตโนมัติ โปรดเลือกเมืองใกล้เคียง หรือเปิดรายละเอียดการคำนวณขั้นสูงเพื่อกรอกพิกัดเอง'
          : "We couldn't find this birth place automatically. Please choose a nearby city or open Advanced Calculation Details to enter coordinates manually.",
      );
      return;
    }

    setError('');
    onSubmit({
      dateRaw: birthDateCe,
      calendarType: CALENDAR_TYPE,
      birthTimeKnown: Boolean(effectiveTime),
      birthTime: effectiveTime,
      birthPlace,
      timezone: effectiveTimezone,
      timezoneOffsetHours: effectiveOffsetHours != null ? String(effectiveOffsetHours) : '',
      latitude: effectiveLatitude,
      longitude: effectiveLongitude,
    });
  }

  function handlePlaceInput(nextPlace: string) {
    setBirthPlace(nextPlace);
    setSelectedPlaceId('');
    if (!manualEdit) {
      setTimezone('');
      setTimezoneOffsetHours('');
      setLatitude('');
      setLongitude('');
    }
  }

  function handlePlaceSelect(place: BirthPlaceSearchResult) {
    const details = locationService.getLocationDetails(place.id);
    if (!details) return;

    const nextOffset = timezoneService.getOffsetForDateTime(details.timezone, birthDateCe, CALENDAR_TYPE, effectiveTime);
    setBirthPlace(place.label);
    setSelectedPlaceId(details.id);
    setTimezone(details.timezone);
    setTimezoneOffsetHours(String(nextOffset?.offsetHours ?? details.defaultUtcOffsetHours ?? ''));
    setLatitude(String(details.latitude));
    setLongitude(String(details.longitude));
    setError('');
  }

  function handleDateChange(nextDate: string) {
    setBirthDateCe(nextDate);
    updateOffset(timezone, nextDate, effectiveTime);
  }

  function handleTimeModeChange(nextKnown: boolean) {
    setBirthTimeKnown(nextKnown);
    if (!nextKnown) {
      setBirthTime('');
      setTimezoneOffsetHours('');
    }
  }

  function handleTimeChange(nextTime: string) {
    setBirthTime(nextTime);
    updateOffset(timezone, birthDateCe, nextTime);
  }

  function updateOffset(nextTimezone: string, nextDate: string, nextTime: string) {
    const nextOffset = timezoneService.getOffsetForDateTime(nextTimezone, nextDate, CALENDAR_TYPE, nextTime);
    if (nextOffset) {
      setTimezoneOffsetHours(String(nextOffset.offsetHours));
    }
  }

  return (
    <div className="step">
      <button type="button" className="back-link" onClick={onBack}>
        {isThai ? 'ย้อนกลับ' : 'Back'}
      </button>
      <SoftCard accent="sage" className="form-shell-card">
        <h2 className="step__title">{isThai ? 'ข้อมูลเกิดของคุณ' : 'Your Birth Profile'}</h2>
        <p className="step__subtitle">
          {isThai
            ? 'เลือกวันเกิดด้วยตัวเลือกวันที่ ระบบจะเก็บวันที่ภายในเป็น ค.ศ. รูปแบบ YYYY-MM-DD เพื่อให้การคำนวณคงเดิม'
            : 'Choose your birth date with the date picker. Internally, Lakhana Lab keeps the date as CE in YYYY-MM-DD format so calculations stay stable.'}
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <section className="form-section-card form-section-card--profile">
            <div className="section-heading">
              <span className="section-heading__kicker">{isThai ? 'ข้อมูลเกิด' : 'Birth Profile'}</span>
              <h3>{isThai ? 'วันเกิด' : 'Date of birth'}</h3>
            </div>

            <div className="form__group">
              <label htmlFor="birthDate" className="form__label">
                {isThai ? 'วันเกิด' : 'Date of birth'}
              </label>
              <input
                id="birthDate"
                type="date"
                className="form__input"
                min="1900-01-01"
                max={new Date().toISOString().slice(0, 10)}
                value={birthDateCe}
                onChange={(e) => handleDateChange(e.target.value)}
              />
              <p className={`date-preview ${interpretedDate ? 'date-preview--ready' : ''}`}>{datePreview}</p>
            </div>
          </section>

          <section className="form-section-card form-section-card--location">
            <div className="section-heading">
              <span className="section-heading__kicker">{isThai ? 'สถานที่เกิด' : 'Birth Location'}</span>
              <h3>{isThai ? 'เวลาและสถานที่' : 'Time and place'}</h3>
            </div>

            <div className="form__group">
              <span className="form__label">{isThai ? 'เวลาเกิด' : 'Birth time'}</span>
              <div className="toggle-row" role="radiogroup" aria-label="Birth time availability">
                <label className={`toggle-pill ${birthTimeKnown ? 'toggle-pill--active' : ''}`}>
                  <input
                    type="radio"
                    name="birthTimeKnown"
                    checked={birthTimeKnown}
                    onChange={() => handleTimeModeChange(true)}
                  />
                  {isThai ? 'ฉันรู้เวลาเกิด' : 'I know my birth time'}
                </label>
                <label className={`toggle-pill ${!birthTimeKnown ? 'toggle-pill--active' : ''}`}>
                  <input
                    type="radio"
                    name="birthTimeKnown"
                    checked={!birthTimeKnown}
                    onChange={() => handleTimeModeChange(false)}
                  />
                  {isThai ? 'ฉันไม่ทราบ' : 'I do not know'}
                </label>
              </div>
            </div>

            {birthTimeKnown && (
              <div className="form__group">
                <label htmlFor="birthTime" className="form__label">
                  {isThai ? 'เวลาเกิดตามท้องถิ่น' : 'Local birth time'}
                </label>
                <input
                  id="birthTime"
                  type="time"
                  className="form__input"
                  value={birthTime}
                  onChange={(e) => handleTimeChange(e.target.value)}
                  aria-label="Birth time"
                />
                <p className="form__hint">
                  {isThai
                    ? 'ใช้เวลาตามสถานที่เกิด หากไม่แน่ใจ เลือก "ฉันไม่ทราบ"'
                    : 'Use the time at the birth place. If unsure, choose "I do not know".'}
                </p>
              </div>
            )}

            <div className="form__group">
              <label htmlFor="birthPlace" className="form__label">
                {isThai ? 'สถานที่เกิด' : 'Birth place'}
              </label>
              <input
                id="birthPlace"
                type="text"
                className="form__input"
                placeholder={isThai ? 'เช่น กรุงเทพฯ, ประเทศไทย' : 'e.g. Bangkok, Thailand'}
                value={birthPlace}
                onChange={(e) => handlePlaceInput(e.target.value)}
                autoComplete="off"
              />
            </div>

            {!birthPlace && (
              <div className="quick-place-row" aria-label="Common birth places">
                {popularPlaces.map((place) => (
                  <button
                    type="button"
                    className="quick-place-chip"
                    key={place.id}
                    onClick={() => handlePlaceSelect(place)}
                  >
                    {place.label}
                  </button>
                ))}
              </div>
            )}

            {birthPlace && suggestions.length > 0 && !selectedPlaceId && (
              <div className="location-suggestions" aria-label="Birth place suggestions">
                {suggestions.map((place) => (
                  <button
                    type="button"
                    className="location-suggestion"
                    key={place.id}
                    onClick={() => handlePlaceSelect(place)}
                  >
                    {place.label}
                  </button>
                ))}
              </div>
            )}

            {birthPlace && suggestions.length === 0 && !selectedPlaceId && !manualEdit && (
              <p className="form__error">
                {isThai
                  ? 'ไม่พบสถานที่เกิดนี้โดยอัตโนมัติ โปรดเลือกเมืองใกล้เคียง หรือเปิดรายละเอียดการคำนวณขั้นสูงเพื่อกรอกพิกัดเอง'
                  : "We couldn't find this birth place automatically. Please choose a nearby city or open Advanced Calculation Details to enter coordinates manually."}
              </p>
            )}
          </section>

          <details
            className="advanced-details form-section-card form-section-card--method"
            open={advancedOpen}
            onToggle={(e) => setAdvancedOpen(e.currentTarget.open)}
          >
            <summary>
              <span>{isThai ? 'วิธีคำนวณ' : 'Calculation Method'}</span>
              <strong>{isThai ? 'รายละเอียดการคำนวณขั้นสูง' : 'Advanced Calculation Details'}</strong>
            </summary>
            <p className="detail-line">{detailLine}</p>

            <dl className="calculation-details">
              <div>
                <dt>{isThai ? 'เขตเวลา' : 'Timezone'}</dt>
                <dd>{timezone || (isThai ? 'ยังไม่พร้อมใช้งาน' : 'Unavailable')}</dd>
              </div>
              <div>
                <dt>{isThai ? 'UTC offset' : 'UTC offset'}</dt>
                <dd>{offset?.label ?? (timezoneOffsetHours ? formatOffset(Number(timezoneOffsetHours)) : isThai ? 'ยังไม่พร้อมใช้งาน' : 'Unavailable')}</dd>
              </div>
              <div>
                <dt>{isThai ? 'ละติจูด' : 'Latitude'}</dt>
                <dd>{latitude || (isThai ? 'ยังไม่พร้อมใช้งาน' : 'Unavailable')}</dd>
              </div>
              <div>
                <dt>{isThai ? 'ลองจิจูด' : 'Longitude'}</dt>
                <dd>{longitude || (isThai ? 'ยังไม่พร้อมใช้งาน' : 'Unavailable')}</dd>
              </div>
              <div>
                <dt>{isThai ? 'สถานะการคำนวณ' : 'Calculation status'}</dt>
                <dd>{isThai ? translateCalculationStatus(calculationStatus) : calculationStatus}</dd>
              </div>
            </dl>

            <button type="button" className="text-button" onClick={() => setManualEdit((value) => !value)}>
              {manualEdit
                ? isThai
                  ? 'ล็อกรายละเอียดอัตโนมัติ'
                  : 'Lock automatic details'
                : isThai
                  ? 'แก้ไขพิกัดเอง'
                  : 'Edit coordinates manually'}
            </button>

            {manualEdit && (
              <div className="manual-coordinate-panel">
                <div className="form-grid">
                  <div className="form__group">
                    <label htmlFor="timezone" className="form__label">
                      {isThai ? 'เขตเวลา' : 'Timezone'}
                    </label>
                    <input
                      id="timezone"
                      type="text"
                      className="form__input"
                      placeholder="Asia/Bangkok"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                    />
                  </div>
                  <div className="form__group">
                    <label htmlFor="timezoneOffset" className="form__label">
                      UTC offset hours
                    </label>
                    <input
                      id="timezoneOffset"
                      type="number"
                      step="0.25"
                      className="form__input"
                      placeholder="7"
                      value={timezoneOffsetHours}
                      onChange={(e) => setTimezoneOffsetHours(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form__group">
                    <label htmlFor="latitude" className="form__label">
                      {isThai ? 'ละติจูด' : 'Latitude'}
                    </label>
                    <input
                      id="latitude"
                      type="number"
                      step="0.0001"
                      className="form__input"
                      placeholder="13.7563"
                      value={latitude}
                      onChange={(e) => setLatitude(e.target.value)}
                    />
                  </div>
                  <div className="form__group">
                    <label htmlFor="longitude" className="form__label">
                      {isThai ? 'ลองจิจูด' : 'Longitude'}
                    </label>
                    <input
                      id="longitude"
                      type="number"
                      step="0.0001"
                      className="form__input"
                      placeholder="100.5018"
                      value={longitude}
                      onChange={(e) => setLongitude(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}
          </details>

          <p className="form__hint">
            {isThai
              ? 'แอปจะไม่ให้คุณกรอกลัคนาเอง Western Ascendant และลัคนาไทยจะคำนวณด้วยโค้ดเท่านั้นเมื่อมีข้อมูลเกิดที่จำเป็น'
              : 'The app never asks you to provide your ascendant manually. Western Ascendant and Thai Lakkana are calculated by deterministic code only when the required birth data is available.'}
          </p>

          {error && <p className="form__error">{error}</p>}

          <PrimaryButton type="submit">{isThai ? 'ดำเนินการต่อ' : 'Continue'}</PrimaryButton>
        </form>
      </SoftCard>
    </div>
  );
}

function isValidTime(time: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

function getDatePreview(dateRaw: string, interpretedDate: ReturnType<typeof interpretBirthDate>, isThai: boolean) {
  if (!dateRaw) {
    return isThai ? 'เลือกวันเกิดเพื่อดูวันที่แบบ พ.ศ.' : 'Choose a birth date to preview the interpreted date.';
  }
  if (!interpretedDate) {
    return isThai ? 'วันที่นี้อยู่นอกช่วงที่รองรับ' : `The date ${dateRaw} is outside the supported range.`;
  }
  if (isThai) {
    return `${formatThaiBirthDate(interpretedDate)} (${interpretedDate.ceYear} CE) - internal date ${dateRaw}`;
  }
  return `Interpreted as ${formatInterpretedDate(interpretedDate)}. Internal date: ${dateRaw}.`;
}

function formatThaiBirthDate(interpretedDate: NonNullable<ReturnType<typeof interpretBirthDate>>) {
  const thaiMonths = [
    'มกราคม',
    'กุมภาพันธ์',
    'มีนาคม',
    'เมษายน',
    'พฤษภาคม',
    'มิถุนายน',
    'กรกฎาคม',
    'สิงหาคม',
    'กันยายน',
    'ตุลาคม',
    'พฤศจิกายน',
    'ธันวาคม',
  ];
  return `${interpretedDate.day} ${thaiMonths[interpretedDate.month - 1]} ${interpretedDate.ceYear + 543}`;
}

function translateCalculationStatus(status: string) {
  if (status.includes('birth time or birth place is missing')) {
    return 'ยังคำนวณลัคนาไม่ได้ เพราะไม่มีเวลาเกิดหรือสถานที่เกิด';
  }
  if (status.includes('Choose a nearby city')) {
    return 'เลือกเมืองใกล้เคียง หรือเปิดการแก้ไขพิกัดเอง';
  }
  if (status.includes('Timezone or coordinates')) {
    return 'เขตเวลาหรือพิกัดยังไม่ครบ';
  }
  if (status.includes('Ready')) {
    return 'พร้อมสำหรับการคำนวณลัคนาและลัคนาไทยแบบกำหนดแน่นอนด้วยโค้ด';
  }
  return status;
}

function getCalculationStatus({
  birthTime,
  birthPlace,
  timezone,
  timezoneOffsetHours,
  latitude,
  longitude,
  selectedPlaceId,
}: {
  birthTime: string;
  birthPlace: string;
  timezone: string;
  timezoneOffsetHours: string;
  latitude: string;
  longitude: string;
  selectedPlaceId: string;
}) {
  if (!birthTime || !birthPlace) {
    return 'Ascendant cannot be calculated because birth time or birth place is missing.';
  }
  if (!selectedPlaceId && (!timezone || !timezoneOffsetHours || !latitude || !longitude)) {
    return 'Choose a nearby city or enable manual coordinate editing.';
  }
  if (!timezone || !timezoneOffsetHours || !latitude || !longitude) {
    return 'Timezone or coordinates are incomplete.';
  }
  return 'Ready for deterministic ascendant and Thai Lakkana calculation.';
}

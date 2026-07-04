import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/dialog.css';

const emptyForm = { nameAr: '', nameEn: '', manager: '' };

export default function DepartmentDialog({ dept, onSave, onClose }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(dept);

  useEffect(() => {
    if (dept) {
      setForm({ nameAr: dept.nameAr || '', nameEn: dept.nameEn || '', manager: dept.manager || '' });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [dept]);

  const validate = () => {
    const e = {};
    if (!form.nameAr.trim()) e.nameAr = t('dialog.err_nameAr');
    if (!form.nameEn.trim()) e.nameEn = t('dialog.err_nameEn');
    if (!form.manager.trim()) e.manager = t('dialog.err_manager');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => { if (validate()) onSave(form); };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="dialog-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true">
        <div className="dialog-header">
          <div className="dialog-icon">{isEdit ? '✏️' : '🏢'}</div>
          <div>
            <h2 className="dialog-title">{isEdit ? t('dialog.editTitle') : t('dialog.addTitle')}</h2>
            <p className="dialog-sub">
              {isEdit ? `${t('dialog.editSub')}: ${dept.nameAr}` : t('dialog.addSub')}
            </p>
          </div>
          <button className="dialog-close" onClick={onClose}>×</button>
        </div>

        <div className="dialog-body">
          <div className="field">
            <label className="field-label">
              {t('dialog.nameAr')} <span className="required">*</span>
            </label>
            <input
              className={`field-input ${errors.nameAr ? 'field-input--error' : ''}`}
              type="text"
              placeholder={t('dialog.nameAr_ph')}
              value={form.nameAr}
              onChange={e => handleChange('nameAr', e.target.value)}
              autoFocus
            />
            {errors.nameAr && <p className="field-error">{errors.nameAr}</p>}
          </div>

          <div className="field">
            <label className="field-label">
              {t('dialog.nameEn')} <span className="required">*</span>
            </label>
            <input
              className={`field-input field-input--ltr ${errors.nameEn ? 'field-input--error' : ''}`}
              type="text"
              placeholder={t('dialog.nameEn_ph')}
              value={form.nameEn}
              onChange={e => handleChange('nameEn', e.target.value)}
              dir="ltr"
            />
            {errors.nameEn && <p className="field-error">{errors.nameEn}</p>}
          </div>

          <div className="field">
            <label className="field-label">
              {t('dialog.manager')} <span className="required">*</span>
            </label>
            <input
              className={`field-input ${errors.manager ? 'field-input--error' : ''}`}
              type="text"
              placeholder={t('dialog.manager_ph')}
              value={form.manager}
              onChange={e => handleChange('manager', e.target.value)}
            />
            {errors.manager && <p className="field-error">{errors.manager}</p>}
          </div>
        </div>

        <div className="dialog-footer">
          <button className="btn-cancel" onClick={onClose}>{t('dialog.cancel')}</button>
          <button className="btn-submit" onClick={handleSubmit}>
            {isEdit ? t('dialog.save') : t('dialog.add')}
          </button>
        </div>
      </div>
    </div>
  );
}

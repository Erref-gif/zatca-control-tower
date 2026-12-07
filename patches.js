(function () {
  function hideLocalOnlyButton() {
    document.querySelectorAll("button").forEach((btn) => {
      const txt = (btn.textContent || "").trim();
      const onclickAttr = btn.getAttribute("onclick") || "";
      if (onclickAttr.includes("openLiveValidateModal") || txt.includes("sa-zatca")) {
        btn.style.display = "none";
      }
    });
  }

  function injectKillerFeatures() {
    hideLocalOnlyButton();
    if (document.getElementById("zatcaKillerPack")) return;

    const container = document.createElement("div");
    container.id = "zatcaKillerPack";
    container.style.cssText = "max-width:1280px;margin:16px auto;padding:0 16px;direction:rtl;font-family:inherit;";

    container.innerHTML = `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:16px;margin-bottom:16px;color:#e2e8f0;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <div style="font-size:16px;font-weight:700;color:#f8fafc;">صحة العملاء (0 إلى 100) — نظرة في 5 ثوانٍ</div>
          <span style="font-size:12px;padding:4px 10px;border-radius:999px;background:#1e293b;color:#cbd5e1;">عرض تجريبي للشريك</span>
        </div>
        <div style="font-size:12px;color:#94a3b8;margin-bottom:12px;">
          آخر فحص: اليوم، 09:12 صباحاً — تم فحص 128 فاتورة هذا الشهر
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
          <div style="background:#111827;border:1px solid #16a34a;border-radius:12px;padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong>شركة الرياض للتجارة</strong>
              <span dir="ltr" style="background:#16a34a;color:#fff;padding:2px 10px;border-radius:999px;font-weight:700;font-size:13px;white-space:nowrap;">95 / 100</span>
            </div>
            <div style="font-size:12px;color:#86efac;margin-top:6px;">حالة ممتازة — مستقر، لا يحتاج تدخل</div>
          </div>
          <div style="background:#111827;border:1px solid #eab308;border-radius:12px;padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong>شركة جدة للخدمات</strong>
              <span dir="ltr" style="background:#eab308;color:#0f172a;padding:2px 10px;border-radius:999px;font-weight:700;font-size:13px;white-space:nowrap;">64 / 100</span>
            </div>
            <div style="font-size:12px;color:#fde047;margin-top:6px;">يحتاج متابعة — فاتورة واحدة مرفوضة، CSID بعد 20 يوم</div>
          </div>
          <div style="background:#111827;border:1px solid #ef4444;border-radius:12px;padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong>شركة الدمام للمقاولات</strong>
              <span dir="ltr" style="background:#ef4444;color:#fff;padding:2px 10px;border-radius:999px;font-weight:700;font-size:13px;white-space:nowrap;">32 / 100</span>
            </div>
            <div style="font-size:12px;color:#fca5a5;margin-top:6px;">حالة حرجة — 3 فواتير مرفوضة، CSID بعد 8 أيام، تدخل الآن</div>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;">
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:16px;color:#e2e8f0;">
          <div style="font-size:15px;font-weight:700;margin-bottom:6px;color:#f8fafc;">المحاكي قبل الإرسال + مترجم الأخطاء بالعربي</div>
          <div style="font-size:12px;color:#94a3b8;margin-bottom:10px;">جرّب الفاتورة قبل إرسالها لـ ZATCA وشاهد النتيجة والحل فوراً.</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" id="simValidBtn" style="background:#16a34a;color:#fff;border:none;padding:8px 12px;border-radius:8px;cursor:pointer;font-weight:600;">جرّب فاتورة سليمة</button>
            <button type="button" id="simErrorBtn" style="background:#dc2626;color:#fff;border:none;padding:8px 12px;border-radius:8px;cursor:pointer;font-weight:600;">جرّب فاتورة فيها خطأ تقريب</button>
          </div>
          <div id="simResultBox" style="background:#111827;border:1px solid #334155;border-radius:10px;padding:12px;font-size:13px;line-height:1.75;">
            <div style="color:#f87171;font-weight:700;font-size:14px;">راح تترفض، صلح هاذي قبل</div>
            <div style="margin-top:4px;"><strong>الخطأ:</strong> فرق 0.05 ريال</div>
            <div><strong>الحل:</strong> بدل السطر 3 من 100.05 إلى 100.00 وعاود ابعث</div>
          </div>
        </div>

        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:16px;color:#e2e8f0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <div style="font-size:15px;font-weight:700;color:#f8fafc;">ملخص شهري باسم الشريك</div>
            <input id="partnerBrandInput" type="text" value="شريكك المعتمد" aria-label="اسم الشريك" style="background:#111827;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:4px 8px;font-size:12px;max-width:170px;" />
          </div>
          <div id="partnerReportBox" style="background:#111827;border:1px solid #334155;border-radius:10px;padding:12px;font-size:13px;line-height:1.75;"></div>
        </div>
      </div>
    `;

    document.body.insertBefore(container, document.body.firstChild);

    function renderReport() {
      const partnerName = (document.getElementById("partnerBrandInput").value || "شريكك المعتمد").trim();
      document.getElementById("partnerReportBox").innerHTML = `
        <div style="font-weight:700;color:#93c5fd;margin-bottom:4px;">تقرير متابعة الفوترة — مقدّم من: ${partnerName}</div>
        <div>• منعنا <strong>12 فاتورة</strong> من الرفض قبل الإرسال هذا الشهر.</div>
        <div>• نبهنا على <strong>2 شهادة CSID</strong> قبل انتهاء صلاحيتها.</div>
        <div>• وفرنا نحو <strong>6 ساعات</strong> من التتبع اليدوي وحل المشاكل مع العملاء.</div>
      `;
    }

    document.getElementById("simValidBtn").addEventListener("click", () => {
      document.getElementById("simResultBox").innerHTML = `
        <div style="color:#4ade80;font-weight:700;font-size:14px;">مقبولة، ابعث وأنت مرتاح</div>
        <div style="margin-top:4px;"><strong>الحالة:</strong> الفاتورة مطابقة ولا يوجد فرق تقريب أو نقص بيانات.</div>
        <div><strong>الخطوة:</strong> أرسلها مباشرة لـ ZATCA دون قلق.</div>
      `;
    });

    document.getElementById("simErrorBtn").addEventListener("click", () => {
      document.getElementById("simResultBox").innerHTML = `
        <div style="color:#f87171;font-weight:700;font-size:14px;">راح تترفض، صلح هاذي قبل</div>
        <div style="margin-top:4px;"><strong>الخطأ:</strong> فرق 0.05 ريال</div>
        <div><strong>الحل:</strong> بدل السطر 3 من 100.05 إلى 100.00 وعاود ابعث</div>
      `;
    });

    document.getElementById("partnerBrandInput").addEventListener("input", renderReport);
    renderReport();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectKillerFeatures);
  } else {
    injectKillerFeatures();
  }
})();

    // MedCalc Pro — Offline PDF Report Generator (no external dependencies)
    (function() {
        function MiniPDF() {
            this._entries = [];   // flat list of {label, value} pairs
            this._title   = '';
        }
        // These methods are called by generatePDFReport — they collect text entries
        MiniPDF.prototype.setFontSize  = function(){ return this; };
        MiniPDF.prototype.setTextColor = function(){ return this; };
        MiniPDF.prototype.addPage      = function(){ return this; };
        MiniPDF.prototype.splitTextToSize = function(txt){ return [String(txt)]; };
        MiniPDF.prototype.text = function(txt){
            var t = Array.isArray(txt) ? txt.join(' ') : String(txt);
            if (t.trim()) this._entries.push(t.trim());
            return this;
        };
        MiniPDF.prototype.save = function(filename){
            // Build a clean printable HTML report using a data URI (no popups needed)
            var entries = this._entries;
            var rows = '';
            entries.forEach(function(e){
                var isHeader = (e === 'Result:' || e === 'Interpretation:' || e === 'MedCalc Pro - Medical Report');
                if (isHeader) {
                    rows += '<h2 style="color:#6366f1;margin:18px 0 4px;font-size:16px">' + esc(e) + '</h2>';
                } else if (e.startsWith('Generated:')) {
                    rows += '<p style="color:#6b7280;font-size:13px;margin:0 0 16px">' + esc(e) + '</p>';
                } else {
                    rows += '<p style="margin:3px 0;font-size:14px;line-height:1.6;white-space:pre-wrap">' + esc(e) + '</p>';
                }
            });

            function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

            var html = [
                '<!DOCTYPE html><html lang="en"><head>',
                '<meta charset="UTF-8">',
                '<title>' + esc(filename) + '</title>',
                '<style>',
                'body{font-family:Arial,sans-serif;max-width:700px;margin:40px auto;padding:0 20px;color:#111}',
                '.banner{background:#6366f1;color:#fff;padding:20px 24px;border-radius:10px;margin-bottom:24px}',
                '.banner h1{margin:0;font-size:22px}',
                '.banner p{margin:4px 0 0;font-size:13px;opacity:.85}',
                '.content{background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:20px 24px}',
                '.footer{margin-top:20px;font-size:12px;color:#9ca3af;border-top:1px solid #e5e7eb;padding-top:12px}',
                '.print-btn{display:block;margin:24px auto 0;background:#6366f1;color:#fff;border:none;',
                '  padding:12px 32px;border-radius:8px;font-size:15px;cursor:pointer;font-weight:600}',
                '.print-btn:hover{background:#4f46e5}',
                '@media print{.print-btn,.no-print{display:none!important}body{margin:20px}}',
                '</style></head><body>',
                '<div class="banner">',
                '  <h1>&#127973; MedCalc Pro &mdash; Medical Report</h1>',
                '  <p>Generated: ' + esc(new Date().toLocaleString()) + '</p>',
                '</div>',
                '<div class="content">' + rows + '</div>',
                '<div class="footer">For educational use only. Consult a qualified clinician before any medical decision.</div>',
                '<button class="print-btn no-print" onclick="window.print()">&#128424;&#65039; Print / Save as PDF</button>',
                '</body></html>'
            ].join('');

            // Use data URI to open — works offline, no popup blocker issues
            var uri = 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
            var a = document.createElement('a');
            a.href = uri;
            a.target = '_blank';
            a.download = filename.replace(/[^a-z0-9_\-\.]/gi, '_');
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        };
        window.jspdf = { jsPDF: MiniPDF };
    })();

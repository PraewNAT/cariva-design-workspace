import { Badge } from "@/lib/app/components/ui/badge";
import { Button } from "@/lib/app/components/ui/button";
import { DatePicker, TimePicker } from "./date-time-pickers";
import { format } from "date-fns";
import { Label } from "@/lib/app/components/ui/label";
import { Progress } from "@/lib/app/components/ui/progress";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/lib/app/components/ui/radio-group";
import { useId, useState } from "react";

export { FileUpload, FileUploadItem } from "./file-upload";
export function DateTimePicker() {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string | null>("09:00");
  return <div className="flex min-w-0 flex-col gap-3">
    <DatePicker label="วันและเวลานัดหมาย" ariaLabel="เลือกวันที่" value={date} onValueChange={setDate} />
    <TimePicker label="เวลา" value={time} onValueChange={setTime} />
    <p role="status">{date ? `${format(date,"dd/MM/yyyy")}${time ? ` ${time}` : ""}` : "ยังไม่ได้เลือกวันที่"}</p>
  </div>;
}
export function Rating() {
  const labelId = useId();
  const [value, setValue] = useState("3");
  return (
    <div className="grid gap-3">
      <Label id={labelId}>ให้คะแนนประสบการณ์</Label>
      <RadioGroup
        aria-labelledby={labelId}
        value={value}
        onValueChange={(v) => setValue(String(v))}
        className="flex flex-wrap gap-4"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <Label key={n} className="flex gap-2">
            <RadioGroupItem value={String(n)} />
            {n} ดาว
          </Label>
        ))}
      </RadioGroup>
      <p role="status">เลือก {value} จาก 5 ดาว</p>
    </div>
  );
}
export function Stepper() {
  const [step, setStep] = useState(0);
  return (
    <div className="grid gap-4">
      <ol aria-label="ขั้นตอนการทำงาน" className="flex flex-wrap gap-4">
        {["ข้อมูล", "ตรวจสอบ", "เสร็จสิ้น"].map((text, i) => (
          <li key={text} aria-current={step === i ? "step" : undefined}>
            <Badge variant={step === i ? "default" : "secondary"}>
              {i + 1} {text}
            </Badge>
          </li>
        ))}
      </ol>
      <Progress value={((step + 1) / 3) * 100} aria-label="ความคืบหน้า" />
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={!step}
          onClick={() => setStep(step - 1)}
        >
          ย้อนกลับ
        </Button>
        <Button disabled={step === 2} onClick={() => setStep(step + 1)}>
          ถัดไป
        </Button>
      </div>
    </div>
  );
}

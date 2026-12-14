import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { todayISO } from "@/lib/fieldUtils";
import { useInvalidateFarm } from "@/lib/useFarmData";

export default function AddReadingDialog({ field, trigger }) {
  const [open, setOpen] = useState(false);
  const invalidate = useInvalidateFarm();
  const [values, setValues] = useState({ reading_on: todayISO(), moisture_percent: "" });

  useEffect(() => {
    if (open) setValues({ reading_on: todayISO(), moisture_percent: "" });
  }, [open]);

  const mutation = useMutation({
    mutationFn: (payload) => base44.entities.MoistureReading.create(payload),
    onSuccess: () => {
      invalidate(field.id);
      setOpen(false);
    },
  });

  const change = (key) => (event) => setValues((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    mutation.mutate({
      field_id: field.id,
      reading_on: values.reading_on,
      moisture_percent: Number(values.moisture_percent),
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-heading">Add moisture reading</DialogTitle>
          <DialogDescription>
            Enter today's reading for {field.name} from your meter or sensor.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="reading-date">Date</Label>
            <Input
              id="reading-date"
              type="date"
              value={values.reading_on}
              onChange={change("reading_on")}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reading-value">Soil moisture (%)</Label>
            <Input
              id="reading-value"
              type="number"
              min="0"
              max="100"
              value={values.moisture_percent}
              onChange={change("moisture_percent")}
              placeholder="32"
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending || values.moisture_percent === ""}
            >
              {mutation.isPending ? "Saving…" : "Save reading"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

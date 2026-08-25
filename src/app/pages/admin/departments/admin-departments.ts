import { Component, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
import { DepartmentsService } from "../../../core/services/departments.service";
import { Department } from "../../../core/models/department.model";

const EMPTY: Omit<Department, "id"> = { name: "", code: "" };

@Component({
  selector: "app-admin-departments",
  imports: [FormsModule],
  templateUrl: "./admin-departments.html",
})
export class AdminDepartments {
  private departmentsService = inject(DepartmentsService);

  departments = toSignal(this.departmentsService.getAll(), { initialValue: [] as Department[] });

  modalOpen = signal(false);
  editingId = signal<number | null>(null);
  form = signal({ ...EMPTY });

  openAdd() {
    this.form.set({ ...EMPTY });
    this.editingId.set(null);
    this.modalOpen.set(true);
  }

  openEdit(d: Department) {
    this.form.set({ name: d.name, code: d.code });
    this.editingId.set(d.id);
    this.modalOpen.set(true);
  }

  close() {
    this.modalOpen.set(false);
  }

  submit() {
    const id = this.editingId();
    const obs = id
      ? this.departmentsService.update(id, this.form())
      : this.departmentsService.add(this.form());
    obs.subscribe(() => this.close());
  }

  remove(d: Department) {
    if (!confirm(`Delete department "${d.name}"? This cannot be undone.`)) return;
    this.departmentsService.remove(d.id).subscribe();
  }
}

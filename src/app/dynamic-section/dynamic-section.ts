import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Section {
  id: number;
  items: InputItem[];
}

interface InputItem {
  value: number;
}

@Component({
  selector: 'app-dynamic-section',
  standalone: true,
  imports: [],
  templateUrl: './dynamic-section.html',
  styleUrl: './dynamic-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicSection {
  private nextId = 1;

  protected sections: Section[] = [{ id: this.nextId++, items: [{ value: 0 }] }];

  protected addSections(): void {
    this.sections = [...this.sections, { id: this.nextId++, items: [{ value: 0 }] }];
    console.info('Sections:', this.sections);
  }

  protected removeSections(index: number): void {
    this.sections = this.sections.filter((_, i) => i !== index);
  }

  protected add(sectionIndex: number): void {
    this.sections = this.sections.map((sec, i) => {
      if (i === sectionIndex) {
        return {
          ...sec,
          items: [...sec.items, { value: 0 }],
        };
      }
      return sec;
    });
  }

  protected remove(sectionIndex: number, itemIndex: number): void {
    this.sections = this.sections.map((sec, i) => {
      if (i === sectionIndex) {
        return {
          ...sec,
          items: sec.items.filter((_, j) => j !== itemIndex),
        };
      }
      return sec;
    });
  }

  protected updateValue(sectionIndex: number, itemIndex: number, newValue: number): void {
    this.sections = this.sections.map((sec, i) => {
      if (i === sectionIndex) {
        return {
          ...sec,
          items: sec.items.map((item, j) => {
            if (j === itemIndex) {
              return { value: newValue };
            }
            return item;
          }),
        };
      }
      return sec;
    });
  }

  protected getResult(inputs: { value: number }[]): string {
    return inputs
      .map((item) => item.value)
      .reduce((result, value) => result + value, 0)
      .toLocaleString();
  }
}

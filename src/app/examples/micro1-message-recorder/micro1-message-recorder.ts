import { Component } from '@angular/core';

type Message = {
  sequence: number;
  content: string;
};

@Component({
  imports: [],
  selector: 'app-micro1-message-recorder',
  styleUrl: './micro1-message-recorder.scss',
  templateUrl: './micro1-message-recorder.html',
})
export class Micro1MessageRecorder {
  requirements = Object.freeze([
    'Handle out-of-order messages.',
    'Handle duplicate messages.',
    'Maintain correct sequence.',
    'Efficiently process incoming messages.',
  ]);

  incomingMessages = [
    { sequence: 3, content: 'C' },
    { sequence: 1, content: 'A' },
    { sequence: 1, content: 'A' },
    { sequence: 2, content: 'B' },
  ];

  public handleMessages(messages: Readonly<Message[]>): string[] {
    const orderedContent: string[] = [];
    const mappedBySequence = new Map<number, Message>();

    if (messages.length === 0) {
      return orderedContent;
    }

    const uniqueSequenceLength = new Set(messages.map((msg) => msg.sequence))
      .size;
    const hasDuplicates = messages.length !== uniqueSequenceLength;

    if (!hasDuplicates) {
      return [...messages]
        .sort((a, b) => a.sequence - b.sequence)
        .map((item) => item.content);
    }

    messages.forEach((msg) => {
      if (mappedBySequence.has(msg.sequence)) {
        return;
      }

      mappedBySequence.set(msg.sequence, msg);
    });

    [...mappedBySequence.values()]
      .sort((a, b) => a.sequence - b.sequence)
      .map((item) => orderedContent.push(item.content));

    this.handleMessageOptimal(messages);

    return orderedContent;
  }

  public handleMessagesWithReuse(messages: Readonly<Message[]>): string[] {
    if (messages.length === 0) {
      return [];
    }

    const uniqueItems = this._getUniqueByKey(messages, 'sequence');
    const hasDuplicates = uniqueItems.length !== messages.length;

    if (!hasDuplicates) {
      return [...messages]
        .sort((a, b) => a.sequence - b.sequence)
        .map((item) => item.content);
    }

    const mappedBySequence = uniqueItems
      .sort((a, b) => a - b)
      .map((item) => {
        return messages.find((m) => m.sequence === item)?.content!;
      });

    return mappedBySequence;
  }

  public handleMessageOptimal(messages: Readonly<Message[]>): string[] {
    const myMap = new Map<number, Message>();

    for (const msg of messages) {
      if (!myMap.has(msg.sequence)) {
        myMap.set(msg.sequence, msg);
      }
    }

    const res = [...myMap.values()]
      .sort((a, b) => a.sequence - b.sequence)
      .map((item) => item.content);

    const data = [
      [2, 6],
      [1, 3],
      [9, 12],
      [8, 10],
    ];
    this.mergeIntervals(data);

    // Case 2
    const data1 = [
      [1, 4],
      [4, 5],
    ];
    // [[1,5]]
    this.mergeIntervals(data1);
    // Case 3
    const data2 = [
      [1, 10],
      [2, 3],
      [4, 8],
    ];
    // [[1,10]]
    this.mergeIntervals(data2);

    // Case 4
    const data3 = [[]];
    // []
    this.mergeIntervals(data3);
    return res;
  }

  public mergeIntervals(intervals: number[][]): number[][] {
    const sorted = [...intervals].sort((a, b) => a[0] - b[0]);

    console.log(sorted);

    const merged: number[][] = [sorted[0]];

    for (let index = 1; index < sorted.length; index++) {
      const curr = sorted[index];
      const prev = merged[merged.length - 1];

      if (curr[0] <= prev[1]) {
        prev[1] = Math.max(prev[1], curr[1]);
      } else {
        merged.push([...curr]);
      }
    }

    console.table(merged);

    return merged;
  }

  private _getUniqueByKey<T, K extends keyof T>(
    items: Readonly<T[]>,
    key: K,
  ): T[K][] {
    const uniqueItems = new Set<T[K]>();
    items.map((item) => uniqueItems.add(item[key]));

    return [...uniqueItems];
  }
}

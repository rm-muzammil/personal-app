export type Task = {
    id: number;
    title: string;
    description: string;
    start_time: number;
    end_time?: number;
    repeat_mode: 'none' | 'weekly' | 'biweekly';
};

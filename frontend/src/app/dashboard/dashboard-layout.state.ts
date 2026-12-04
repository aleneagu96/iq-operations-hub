import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';

export type DashboardColumn = 'leftColumn' | 'rightColumn';

export type DashboardWidgetId =
  | 'taskChart'
  | 'projectProgress'
  | 'teamWorkload'
  | 'activity';

export interface DashboardLayoutStateModel {
  leftColumn: DashboardWidgetId[];
  rightColumn: DashboardWidgetId[];
}

export class SetDashboardWidgetOrder {
  static readonly type = '[Dashboard Layout] Set Widget Order';

  constructor(
    public readonly column: DashboardColumn,
    public readonly widgetIds: DashboardWidgetId[],
  ) {}
}

@State<DashboardLayoutStateModel>({
  name: 'dashboardLayout',
  defaults: {
    leftColumn: ['taskChart', 'projectProgress'],
    rightColumn: ['teamWorkload', 'activity'],
  },
})
@Injectable()
export class DashboardLayoutState {
  @Selector()
  static leftColumn(state: DashboardLayoutStateModel): DashboardWidgetId[] {
    return state.leftColumn;
  }

  @Selector()
  static rightColumn(state: DashboardLayoutStateModel): DashboardWidgetId[] {
    return state.rightColumn;
  }

  @Action(SetDashboardWidgetOrder)
  setWidgetOrder(
    context: StateContext<DashboardLayoutStateModel>,
    { column, widgetIds }: SetDashboardWidgetOrder,
  ): void {
    context.patchState(
      column === 'leftColumn' ? { leftColumn: widgetIds } : { rightColumn: widgetIds },
    );
  }
}

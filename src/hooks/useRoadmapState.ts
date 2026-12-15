import { useCallback, useEffect, useState } from 'react';
import type { ResourceLink, RoadmapTopic, RoadmapUserState } from '../types/roadmap';

const STORAGE_KEY = 'system-design-roadmap-state-v1';

const DEFAULT_STATE: RoadmapUserState = {
  completedTopicIds: [],
  notesByWeek: {},
  customTopicsByWeek: {},
  resourcesByWeek: {},
};

function loadInitialState(): RoadmapUserState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<RoadmapUserState>;
    return {
      completedTopicIds: Array.isArray(parsed.completedTopicIds) ? parsed.completedTopicIds : [],
      notesByWeek: parsed.notesByWeek && typeof parsed.notesByWeek === 'object' ? parsed.notesByWeek : {},
      customTopicsByWeek:
        parsed.customTopicsByWeek && typeof parsed.customTopicsByWeek === 'object'
          ? parsed.customTopicsByWeek
          : {},
      resourcesByWeek:
        parsed.resourcesByWeek && typeof parsed.resourcesByWeek === 'object'
          ? parsed.resourcesByWeek
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useRoadmapState() {
  const [state, setState] = useState<RoadmapUserState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [state]);

  const toggleTopic = useCallback((topicId: string) => {
    setState((prev) => {
      const exists = prev.completedTopicIds.includes(topicId);
      return {
        ...prev,
        completedTopicIds: exists
          ? prev.completedTopicIds.filter((id) => id !== topicId)
          : [...prev.completedTopicIds, topicId],
      };
    });
  }, []);

  const toggleWeekAll = useCallback((topicIds: string[], markComplete: boolean) => {
    setState((prev) => {
      const nextSet = new Set(prev.completedTopicIds);
      for (const id of topicIds) {
        if (markComplete) {
          nextSet.add(id);
        } else {
          nextSet.delete(id);
        }
      }
      return {
        ...prev,
        completedTopicIds: Array.from(nextSet),
      };
    });
  }, []);

  const updateWeekNote = useCallback((weekNumber: number, note: string) => {
    setState((prev) => ({
      ...prev,
      notesByWeek: {
        ...prev.notesByWeek,
        [weekNumber]: note,
      },
    }));
  }, []);

  const addCustomTopic = useCallback((weekNumber: number, label: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    const newTopic: RoadmapTopic = {
      id: `custom-w${weekNumber}-${Date.now()}`,
      label: trimmed,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      customTopicsByWeek: {
        ...prev.customTopicsByWeek,
        [weekNumber]: [...(prev.customTopicsByWeek[weekNumber] ?? []), newTopic],
      },
    }));
  }, []);

  const removeCustomTopic = useCallback((weekNumber: number, topicId: string) => {
    setState((prev) => ({
      ...prev,
      completedTopicIds: prev.completedTopicIds.filter((id) => id !== topicId),
      customTopicsByWeek: {
        ...prev.customTopicsByWeek,
        [weekNumber]: (prev.customTopicsByWeek[weekNumber] ?? []).filter((t) => t.id !== topicId),
      },
    }));
  }, []);

  const addResource = useCallback((weekNumber: number, title: string, url: string) => {
    const trimmedTitle = title.trim();
    const trimmedUrl = url.trim();
    if (!trimmedTitle || !trimmedUrl) return;
    const normalizedUrl = /^https?:\/\//i.test(trimmedUrl) ? trimmedUrl : `https://${trimmedUrl}`;
    const newResource: ResourceLink = {
      id: `res-w${weekNumber}-${Date.now()}`,
      title: trimmedTitle,
      url: normalizedUrl,
    };
    setState((prev) => ({
      ...prev,
      resourcesByWeek: {
        ...prev.resourcesByWeek,
        [weekNumber]: [...(prev.resourcesByWeek[weekNumber] ?? []), newResource],
      },
    }));
  }, []);

  const removeResource = useCallback((weekNumber: number, resourceId: string) => {
    setState((prev) => ({
      ...prev,
      resourcesByWeek: {
        ...prev.resourcesByWeek,
        [weekNumber]: (prev.resourcesByWeek[weekNumber] ?? []).filter((r) => r.id !== resourceId),
      },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
    state,
    toggleTopic,
    toggleWeekAll,
    updateWeekNote,
    addCustomTopic,
    removeCustomTopic,
    addResource,
    removeResource,
    resetProgress,
  };
}

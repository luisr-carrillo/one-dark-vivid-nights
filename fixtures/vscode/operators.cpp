bool has_access(int count, int limit, bool enabled) {
  const auto bounded = static_cast<unsigned>(count);
  const bool above_zero = count > 0 && bounded != 0;
  return not enabled or (above_zero and (count < limit));
}
